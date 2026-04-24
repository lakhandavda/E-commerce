import express from 'express';
import SupportTicket from '../model/SupportTicket.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Create ticket
router.post('/create', verifyToken, async (req, res) => {
    try {
        const { subject, message } = req.body;
        const ticket = await SupportTicket.create({ userId: req.user._id, subject, message });
        res.status(201).json({ message: 'Ticket created successfully', ticket });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get own tickets
router.get('/my-tickets', verifyToken, async (req, res) => {
    try {
        const tickets = await SupportTicket.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin: get all tickets
router.get('/all', verifyToken, isAdmin, async (req, res) => {
    try {
        const tickets = await SupportTicket.find()
            .populate('userId', 'fullName email')
            .sort({ createdAt: -1 });
        res.status(200).json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin: resolve ticket
router.patch('/resolve/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const ticket = await SupportTicket.findByIdAndUpdate(
            req.params.id,
            { status: 'resolved' },
            { new: true }
        );
        if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
        res.status(200).json({ message: 'Ticket resolved', ticket });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
