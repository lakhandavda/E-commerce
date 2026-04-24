import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const [isAdminOpen, setIsAdminOpen] = React.useState(false)
  const [isVendorOpen, setIsVendorOpen] = React.useState(false)
  
  const token = localStorage.getItem('token')
  const userRole = localStorage.getItem('userRole')
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.clear()
    navigate('/')
  }

  return (
    <div className='container shadow-sm mb-4 bg-white sticky-top'>
      <nav className='navbar navbar-expand-lg navbar-light'>
          <Link className='navbar-brand fw-bold text-success' to='/'>
            🌿 Green Leaf Grocers
          </Link>
          <button
            className='navbar-toggler'
            type='button'
            data-bs-toggle='collapse'
            data-bs-target='#navbarSupportedContent'
            aria-controls='navbarSupportedContent'
            aria-expanded='false'
            aria-label='Toggle navigation'
          >
            <span className='navbar-toggler-icon'></span>
          </button>

          <div className='collapse navbar-collapse' id='navbarSupportedContent'>
            <ul className='navbar-nav mx-auto mb-2 mb-lg-0 '>
              <li className='nav-item'>
                <Link className='nav-link' to='/'>Home</Link>
              </li>
              <li className='nav-item'>
                <Link className='nav-link' to='/products'>Products</Link>
              </li>
              
              {/* Admin Dropdown */}
              {userRole === 'admin' && (
                <li className={`nav-item dropdown ${isAdminOpen ? 'show' : ''}`}>
                  <button 
                    className="nav-link dropdown-toggle fw-bold text-primary border-0 bg-transparent" 
                    onClick={() => setIsAdminOpen(!isAdminOpen)}
                  >
                    Admin Tools
                  </button>
                  <ul className={`dropdown-menu shadow ${isAdminOpen ? 'show' : ''}`} style={{ position: 'absolute' }}>
                    <li><Link className="dropdown-item" to="/admin-dashboard" onClick={() => setIsAdminOpen(false)}>📊 Dashboard</Link></li>
                    <li><Link className="dropdown-item" to="/manage-product" onClick={() => setIsAdminOpen(false)}>📦 Products</Link></li>
                    <li><Link className="dropdown-item" to="/category-management" onClick={() => setIsAdminOpen(false)}>📁 Categories</Link></li>
                    <li><Link className="dropdown-item" to="/user-management" onClick={() => setIsAdminOpen(false)}>👥 Users</Link></li>
                    <li><Link className="dropdown-item" to="/support-management" onClick={() => setIsAdminOpen(false)}>🎫 Support</Link></li>
                    <li><Link className="dropdown-item" to="/order" onClick={() => setIsAdminOpen(false)}>🛒 Orders</Link></li>
                  </ul>
                </li>
              )}

              {/* Vendor Dropdown */}
              {userRole === 'vendor' && (
                <li className={`nav-item dropdown ${isVendorOpen ? 'show' : ''}`}>
                  <button 
                    className="nav-link dropdown-toggle fw-bold text-info border-0 bg-transparent" 
                    onClick={() => setIsVendorOpen(!isVendorOpen)}
                  >
                    Vendor Panel
                  </button>
                  <ul className={`dropdown-menu shadow ${isVendorOpen ? 'show' : ''}`} style={{ position: 'absolute' }}>
                    <li><Link className="dropdown-item" to="/vendor-dashboard" onClick={() => setIsVendorOpen(false)}>📊 Dashboard</Link></li>
                    <li><Link className="dropdown-item" to="/manage-product" onClick={() => setIsVendorOpen(false)}>🏪 My Shop</Link></li>
                    <li><Link className="dropdown-item" to="/vendor-analytics" onClick={() => setIsVendorOpen(false)}>📈 Analytics</Link></li>
                    <li><Link className="dropdown-item" to="/order" onClick={() => setIsVendorOpen(false)}>🛒 Orders</Link></li>
                  </ul>
                </li>
              )}

              {/* User Links */}
              {userRole === 'user' && (
                <>
                  <li className='nav-item'>
                    <Link className='nav-link' to='/wishlist'>Wishlist</Link>
                  </li>
                  <li className='nav-item'>
                    <Link className='nav-link' to='/add-to-cart'>Cart</Link>
                  </li>
                  <li className='nav-item'>
                    <Link className='nav-link' to='/order'>Orders</Link>
                  </li>
                  <li className='nav-item'>
                    <Link className='nav-link' to='/support'>Support</Link>
                  </li>
                </>
              )}
              
              <li className='nav-item'>
                <Link className='nav-link' to='/about'>About</Link>
              </li>
              <li className='nav-item'>
                <Link className='nav-link' to='/contact'>Contact</Link>
              </li>
            </ul>

            <div className='d-flex gap-2 align-items-center'>
              {token ? (
                <>
                  <Link to="/profile" className="btn btn-outline-success btn-sm">👤 Profile</Link>
                  <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline-success btn-sm">Login</Link>
                  <Link to="/register" className="btn btn-success btn-sm">Register</Link>
                </>
              )}
            </div>
          </div>
      </nav>
    </div>
  )
}

export default Navbar
