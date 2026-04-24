import express, { Router } from 'express'
import AddToCart from '../model/AddToCart.js'
import { verifyToken } from '../middleware/authMiddleware.js';
import razorpayInstance from '../config/razorpay.js';
import crypto from 'crypto';
import Order from '../model/Order.js';
import Product from '../model/Product.js';
import { isAdmin, isAdminOrVendor } from '../middleware/roleMiddleware.js'

const router = express.Router()


router.post('/create-order', async (req, res) => {
    const { amount, currency } = req.body;

    try {
        const options = {
            amount: amount * 100, // Convert amount to smallest currency unit
            currency: currency || 'INR',
        };

        const order = await razorpayInstance.orders.create(options);
        res.status(200).json(order);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error creating RazorPay order');
    }
});

router.post('/verify-payment',verifyToken, async (req, res) => {
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;
    try {
        const sign = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(sign)
            .digest('hex');
        if(razorpay_signature !== expectedSignature){
            return res.status(400).json({ message: 'Invalid Signature' });
        }
        const cart = await AddToCart.findOne({userId: req.user._id})
        if(!cart){
            return res.status(400).json({message: 'Cart is empty'})
        }

        const newOrder = new Order({
            userId: req.user._id,
            items: cart.items.map(item => ({
                productId: item.productId,
                productImage: item.productImage,
                productDescription: item.productDescription,
                productPrice: item.productPrice,
                productName: item.productName,
                quantity: item.quantity
            })),
            totalAmount: cart.totalAmount,
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
            signature: razorpay_signature,
            paymentStatus: "Paid"
        })

        await newOrder.save();

        for(let item of cart.items){
            await Product.findOneAndUpdate(
                item.productId,
                {
                    $inc : { stock: -item.quantity}
                }
            )
        }

        await AddToCart.findOneAndDelete({userId: req.user._id});

        res.status(200).json({ message: 'Payment verified successfully', order: newOrder });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error verifying payment');
    }
});

router.get('/list', verifyToken, async(req, res)=> {
    try {
        const orders = await Order.find({userId: req.user._id}).populate('userId', 'fullName email')

        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }

})
router.get('/admin/list', verifyToken, isAdmin, async(req, res)=> {
    try {
        const orders = await Order.find().populate('userId', 'fullName email')
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
})

// Get orders for specific vendor
router.get('/vendor/list', verifyToken, isAdminOrVendor, async (req, res) => {
    try {
        // Find products owned by this vendor
        const vendorProducts = await Product.find({ vendorId: req.user._id }).select('_id');
        const productIds = vendorProducts.map(p => p._id);

        // Find orders containing these products
        const orders = await Order.find({
            'items.productId': { $in: productIds }
        }).populate('userId', 'fullName email');

        // Filter items in each order to show only vendor's items? 
        // Or show the whole order but highlight? The doc isn't specific.
        // I'll show the whole order where they have at least one item.
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

router.patch('/status/:orderId', verifyToken, isAdminOrVendor, async (req, res) => {
    try {
        const { orderId } = req.params
        const { orderStatus, paymentStatus } = req.body

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        if (orderStatus) {
            order.orderStatus = orderStatus;
            order.statusHistory.push({ status: orderStatus });
        }
        if (paymentStatus) order.paymentStatus = paymentStatus;

        await order.save();
        res.status(200).json(order);
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Server Error' })
    }
})

export default router;