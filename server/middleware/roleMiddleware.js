export const isAdmin = async (req, res, next) => {
    req.user && req.user.role === 'admin' ? next() : res.status(403).json({ message: 'Access denied: Admin only' })
}

export const isVendor = async (req, res, next) => {
    req.user && req.user.role === 'vendor' ? next() : res.status(403).json({ message: 'Access denied: Vendor only' })
}

export const isAdminOrVendor = async (req, res, next) => {
    req.user && (req.user.role === 'admin' || req.user.role === 'vendor') ? next() : res.status(403).json({ message: 'Access denied' })
}