import express from 'express';
import Order from '../model/Order.js';
import User from '../model/User.js';
import Product from '../model/Product.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { isAdmin, isAdminOrVendor } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Admin: platform-wide stats
router.get('/stats', verifyToken, isAdmin, async (req, res) => {
    try {
        const totalSales = await Order.aggregate([
            { $match: { paymentStatus: 'Paid' } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);

        const usersCount = await User.countDocuments({ role: 'user' });
        const vendorsCount = await User.countDocuments({ role: 'vendor' });
        const productsCount = await Product.countDocuments();
        const activeOrders = await Order.countDocuments({ orderStatus: { $in: ['Processing', 'Shipped', 'Out for Delivery'] } });

        const monthlySales = await Order.aggregate([
            { $match: { paymentStatus: 'Paid' } },
            { $group: { _id: { $month: "$createdAt" }, revenue: { $sum: "$totalAmount" } } },
            { $sort: { "_id": 1 } }
        ]);

        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const chartData = monthlySales.map(item => ({
            name: monthNames[item._id - 1],
            revenue: item.revenue
        }));

        res.status(200).json({
            revenue: totalSales[0]?.total || 0,
            users: usersCount,
            vendors: vendorsCount,
            products: productsCount,
            activeOrders,
            chartData
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Vendor: their own stats
router.get('/vendor-stats', verifyToken, isAdminOrVendor, async (req, res) => {
    try {
        const vendorProducts = await Product.find({ vendorId: req.user._id }).select('_id');
        const productIds = vendorProducts.map(p => p._id);

        const totalRevenue = await Order.aggregate([
            { $match: { paymentStatus: 'Paid', 'items.productId': { $in: productIds } } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);

        const totalOrders = await Order.countDocuments({ 'items.productId': { $in: productIds } });

        const monthlySales = await Order.aggregate([
            { $match: { paymentStatus: 'Paid', 'items.productId': { $in: productIds } } },
            { $group: { _id: { $month: "$createdAt" }, revenue: { $sum: "$totalAmount" }, orders: { $sum: 1 } } },
            { $sort: { "_id": 1 } }
        ]);

        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const chartData = monthlySales.map(item => ({
            name: monthNames[item._id - 1],
            revenue: item.revenue,
            orders: item.orders
        }));

        res.status(200).json({
            revenue: totalRevenue[0]?.total || 0,
            totalOrders,
            products: productIds.length,
            chartData
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
