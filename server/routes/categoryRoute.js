import express from 'express';
import Category from '../model/Category.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public: list all categories
router.get('/list', async (req, res) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin: add category
router.post('/add', verifyToken, isAdmin, async (req, res) => {
    try {
        const { name, description } = req.body;
        const exists = await Category.findOne({ name: name.trim() });
        if (exists) return res.status(400).json({ message: 'Category already exists' });
        const category = await Category.create({ name: name.trim(), description });
        res.status(201).json({ message: 'Category added successfully', category });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin: edit category
router.put('/edit/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const { name, description } = req.body;
        const category = await Category.findByIdAndUpdate(
            req.params.id,
            { name: name.trim(), description },
            { new: true }
        );
        if (!category) return res.status(404).json({ message: 'Category not found' });
        res.status(200).json({ message: 'Category updated', category });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin: delete category
router.delete('/delete/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        await Category.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Category deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
