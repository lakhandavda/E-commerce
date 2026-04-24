import express, { Router } from 'express'
import Product from '../model/Product.js'
import AddToCart from '../model/AddToCart.js'
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router()


router.post('/add', verifyToken, async (req, res) => {
    try {
        const { productId, userId} = req.body
        const product = await Product.findById(productId)

        if(!product) return res.status(404).json({ message: 'Product not found' })

        let cart = await AddToCart.findOne({ userId }) 
        
        if(!cart){
            cart = new AddToCart({ userId, items: [] })
        }       

        const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId)

        if(itemIndex > -1){
            cart.items[itemIndex].quantity += 1
        }
        else{


            cart.items.push({
                productId,
                productImage: product.productImage,
                productDescription: product.productDescription,
                productPrice: product.productPrice,
                productName: product.productName,
            })
        }
        cart.totalAmount = cart.items.reduce((acc, item) => acc + item.productPrice * item.quantity, 0)
        
        await cart.save()

        res.status(200).json({ message: 'Product added to cart' })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in adding cart' })
    }
})

router.get('/list/', verifyToken, async (req, res) => {
    try {
        const cart = await AddToCart.findOne({ userId: req.user._id })
        if(cart){
            res.json(cart)
        }
        else{
            res.status(404).json({ message: 'Cart not found' })
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in fetching cart' })
    }
})

router.put('/update/:productId', verifyToken, async (req, res) => {
    try {
        const { productId } = req.params
        const { quantity } = req.body

        const cart = await AddToCart.findOne({ userId: req.user._id })
        if (!cart) return res.status(404).json({ message: 'Cart not found' })

        const item = cart.items.find(item => item.productId.toString() === productId)
        if (!item) return res.status(404).json({ message: 'Item not found in cart' })

        if (quantity <= 0) {
            // Remove the item entirely
            cart.items = cart.items.filter(item => item.productId.toString() !== productId)
        } else {
            item.quantity = quantity
        }

        cart.totalAmount = cart.items.reduce((acc, item) => acc + item.productPrice * item.quantity, 0)
        await cart.save()

        res.status(200).json({ message: 'Cart updated successfully' })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Error in updating cart' })
    }
})

export default router;