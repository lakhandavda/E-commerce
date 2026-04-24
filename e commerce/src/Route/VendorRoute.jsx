import { Navigate } from 'react-router-dom'

const VendorRoute = ({ children }) => {
    const role = localStorage.getItem('userRole')
    if (role !== 'vendor') {
        return <Navigate to="/" />
    }
    return children
}

export default VendorRoute
