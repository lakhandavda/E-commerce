import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import User from './model/User.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import productRoute from './routes/productRoute.js'
import cartRoute from './routes/cartRoute.js'
import orderRoute from './routes/orderRoute.js'
import wishlistRoute from './routes/wishlistRoute.js'
import supportRoute from './routes/supportRoute.js'
import analyticsRoute from './routes/analyticsRoute.js'
import categoryRoute from './routes/categoryRoute.js'
import userRoute from './routes/userRoute.js'
import dotenv from 'dotenv'
dotenv.config()
import dns from 'node:dns/promises'
dns.setServers(['1.1.1.1', '8.8.8.8'])

const app = express()
const port = 3000

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected')
  })
  .catch(error => {
    console.log(error)
  })

app.use(cors())
app.use(express.json())
app.use('/upload', express.static('upload'))

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post('/register', async (req, res) => {
  try {
    const { fullName, email, phone, password, role, storeName } = req.body

    const existingEmail = await User.findOne({ email })
    if (existingEmail) {
      return res.status(400).json({ message: 'Email already exists' })
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    await User.create({
      fullName,
      email,
      phone,
      password: hashedPassword,
      role: role || 'user',
      storeName: storeName || ''
    })

    res.status(200).json({ message: 'user is registered' })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: error })
  }
})
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const existingEmail = await User.findOne({ email })

    if (!existingEmail) {
      return res.status(400).json({ message: 'Email does not exist' })
    }
    const matchPassword = await bcrypt.compare(password, existingEmail.password)

    if (!matchPassword) {
      return res.status(400).json({ message: 'Invalid password' })
    }
    const token = await jwt.sign({id: existingEmail._id}, process.env.JWT_SECRET, { expiresIn: '1D' })
    
    res.status(200).json({ message: 'Login successful', token, user: existingEmail })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: error })
  }
})

app.use('/product', productRoute)
app.use('/cart', cartRoute)
app.use('/order', orderRoute)
app.use('/wishlist', wishlistRoute)
app.use('/support', supportRoute)
app.use('/analytics', analyticsRoute)
app.use('/category', categoryRoute)
app.use('/user', userRoute)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
