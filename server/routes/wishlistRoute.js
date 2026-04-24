import express from 'express';
import Wishlist from '../model/Wishlist.js';

const router = express.Router();

// Add to wishlist
router.post('/add', async (req, res) => {
    try {
        const { userId, productId } = req.body;
        let wishlist = await Wishlist.findOne({ userId });
        
        if (!wishlist) {
            wishlist = await Wishlist.create({ userId, products: [productId] });
        } else {
            if (!wishlist.products.includes(productId)) {
                wishlist.products.push(productId);
                await wishlist.save();
            }
        }
        res.status(200).json({ message: 'Product added to wishlist', wishlist });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Remove from wishlist
router.post('/remove', async (req, res) => {
    try {
        const { userId, productId } = req.body;
        const wishlist = await Wishlist.findOne({ userId });
        if (wishlist) {
            wishlist.products = wishlist.products.filter(id => id.toString() !== productId);
            await wishlist.save();
        }
        res.status(200).json({ message: 'Product removed from wishlist', wishlist });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get user wishlist
router.get('/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const wishlist = await Wishlist.findOne({ userId }).populate('products');
        res.status(200).json(wishlist || { products: [] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
