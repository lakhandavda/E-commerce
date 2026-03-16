import express, { Router } from 'express'
import Product from '../model/Product.js'
import multer from 'multer';
import { verifyToken } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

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

router.post('/add', verifyToken, isAdmin, upload.single('productImage'), async (req, res) => {
    try {
        const { productName, productDescription, productPrice} = req.body
        await Product.create({productName, productDescription, productPrice, productImage: req.file.filename})
        
        res.status(200).json({ message: 'Product added successfully' })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error adding product' })
    }
})

router.put('/edit/:editId', verifyToken, isAdmin, upload.single('productImage'), async (req, res) => {
    try {
        const { productName, productDescription, productPrice} = req.body
        console.log(productName, productDescription, productPrice, req.file.filename)
        const {editId} = req.params
        const product = await Product.findById(editId)
        if(product){
            await Product.findByIdAndUpdate(editId, { productName, productDescription, productPrice, productImage: req.file.filename })
            res.status(200).json({ message: 'Product updated successfully' })
        }
        else{
            res.status(404).json({ message: 'Product not found' })
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error updating product' })
    }
})

router.get('/list', async (req, res) => {
    try {
        const products = await Product.find()

        res.status(200).json({ message: 'Products listed successfully', products })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in listing product' })
    }
})

router.get('/product-detail/:id', async (req, res) => {
    try {
        const { id } = req.params
        
        const product = await Product.findById({_id:id})


        res.status(200).json({ message: 'Product detail fetched successfully', product })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in fetching product detail' })
    }
})


router.delete('/delete/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const {id} = req.params
        await Product.findByIdAndDelete({_id : id})

        res.status(200).json({ message: 'Product deleted successfully' })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in deleting product' })
    }
})

export default router;