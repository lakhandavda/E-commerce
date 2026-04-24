import { Navigate } from 'react-router-dom'

// Allows both admins and vendors — used for shared pages like ManageProduct
const AdminOrVendorRoute = ({ children }) => {
    const role = localStorage.getItem('userRole')
    if (role !== 'admin' && role !== 'vendor') {
        return <Navigate to="/" />
    }
    return children
}

export default AdminOrVendorRoute
