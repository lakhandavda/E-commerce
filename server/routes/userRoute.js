import express from 'express';
import User from '../model/User.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// ─── User Profile ────────────────────────────────────────────────────────────

router.get('/profile', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/profile', verifyToken, async (req, res) => {
    try {
        const { fullName, phone } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { fullName, phone },
            { new: true }
        ).select('-password');
        res.status(200).json({ message: 'Profile updated successfully', user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ─── Addresses ───────────────────────────────────────────────────────────────

router.get('/addresses', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('addresses');
        res.status(200).json(user.addresses || []);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/address', verifyToken, async (req, res) => {
    try {
        const { label, street, city, state, pincode } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $push: { addresses: { label, street, city, state, pincode } } },
            { new: true }
        ).select('addresses');
        res.status(200).json({ message: 'Address added', addresses: user.addresses });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/address/:addressId', verifyToken, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $pull: { addresses: { _id: req.params.addressId } } },
            { new: true }
        ).select('addresses');
        res.status(200).json({ message: 'Address removed', addresses: user.addresses });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ─── Admin: User Management ───────────────────────────────────────────────────

router.get('/admin/users', verifyToken, isAdmin, async (req, res) => {
    try {
        const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.patch('/admin/status/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        user.isActive = !user.isActive;
        await user.save();
        res.status(200).json({ message: `User ${user.isActive ? 'activated' : 'suspended'}`, user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ─── Admin: Vendor Management ─────────────────────────────────────────────────

router.get('/admin/vendors', verifyToken, isAdmin, async (req, res) => {
    try {
        const vendors = await User.find({ role: 'vendor' }).select('-password').sort({ createdAt: -1 });
        res.status(200).json(vendors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.patch('/admin/verify/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const vendor = await User.findById(req.params.id);
        if (!vendor || vendor.role !== 'vendor')
            return res.status(404).json({ message: 'Vendor not found' });
        vendor.isVerified = !vendor.isVerified;
        await vendor.save();
        res.status(200).json({ message: `Vendor ${vendor.isVerified ? 'verified' : 'unverified'}`, vendor });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
