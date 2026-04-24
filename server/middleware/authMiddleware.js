import jwt from 'jsonwebtoken'
import User from '../model/User.js'

export const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token) {
            return res.status(401).json({ message: 'Token is missing' })
        }
        const verifyToken = token.split(' ')[1]
        const decoded = jwt.verify(verifyToken, process.env.JWT_SECRET)
        const user = await User.findById(decoded.id)
        if (!user) {
            return res.status(401).json({ message: 'User not found' })
        }
        req.user = user
        
        next()
    }
    catch (error) {
        console.log(error)
        res.status(401).json({ message: 'Invalid Tokem' })
    }
}