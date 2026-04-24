import express, { Router } from 'express'
import Product from '../model/Product.js'
import multer from 'multer';
import { verifyToken } from '../middleware/authMiddleware.js';
import { isAdmin, isAdminOrVendor } from '../middleware/roleMiddleware.js';

const router = express.Router()

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'upload')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix +'.jpg')
  }
})

const upload = multer({ storage: storage })

router.post('/add', verifyToken, isAdminOrVendor, upload.single('productImage'), async (req, res) => {
    try {
        const { productName, productDescription, productPrice, stock } = req.body
        const vendorId = req.user.role === 'vendor' ? req.user._id : req.body.vendorId;
        
        await Product.create({
            productName, 
            productDescription, 
            productPrice, 
            productImage: req.file.filename,
            stock: stock || 0,
            vendorId
        })
        
        res.status(200).json({ message: 'Product added successfully' })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error adding product' })
    }
})

router.put('/edit/:editId', verifyToken, isAdminOrVendor, upload.single('productImage'), async (req, res) => {
    try {
        const { productName, productDescription, productPrice, stock } = req.body
        const { editId } = req.params
        const product = await Product.findById(editId)
        if (!product) return res.status(404).json({ message: 'Product not found' })

        // Vendors can only edit their own products
        if (req.user.role === 'vendor' && product.vendorId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to edit this product' })
        }

        const updateData = { productName, productDescription, productPrice }
        if (stock !== undefined) updateData.stock = stock
        // Only update image if a new one was uploaded
        if (req.file) updateData.productImage = req.file.filename

        await Product.findByIdAndUpdate(editId, updateData)
        res.status(200).json({ message: 'Product updated successfully' })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error updating product' })
    }
})

router.get('/list', async (req, res) => {
    try {
        const products = await Product.find().populate('category', 'name')
        res.status(200).json({ message: 'Products listed successfully', products })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in listing product' })
    }
})

router.get('/product-detail/:id', async (req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findById(id).populate('category', 'name')
        res.status(200).json({ message: 'Product detail fetched successfully', product })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in fetching product detail' })
    }
})

// Search, filter, sort
router.get('/search', async (req, res) => {
    try {
        const { q, category, minPrice, maxPrice, sort } = req.query
        const filter = {}

        if (q) filter.productName = { $regex: q, $options: 'i' }
        if (category) filter.category = category
        if (minPrice || maxPrice) {
            filter.productPrice = {}
            if (minPrice) filter.productPrice.$gte = Number(minPrice)
            if (maxPrice) filter.productPrice.$lte = Number(maxPrice)
        }

        let query = Product.find(filter).populate('category', 'name')
        if (sort === 'price_asc') query = query.sort({ productPrice: 1 })
        else if (sort === 'price_desc') query = query.sort({ productPrice: -1 })
        else query = query.sort({ _id: -1 })

        const products = await query
        res.status(200).json({ products })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})



router.delete('/delete/:id', verifyToken, isAdminOrVendor, async (req, res) => {
    try {
        const {id} = req.params
        const product = await Product.findById(id);
        
        if (!product) return res.status(404).json({ message: 'Product not found' });
        
        // Check ownership if vendor
        if (req.user.role === 'vendor' && product.vendorId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to delete this product' });
        }

        await Product.findByIdAndDelete({_id : id})
        res.status(200).json({ message: 'Product deleted successfully' })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in deleting product' })
    }
})

// Get products for currently logged in vendor
router.get('/my-products', verifyToken, isAdminOrVendor, async (req, res) => {
    try {
        const products = await Product.find({ vendorId: req.user._id });
        res.status(200).json({ products });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching vendor products' });
    }
})

export default router;