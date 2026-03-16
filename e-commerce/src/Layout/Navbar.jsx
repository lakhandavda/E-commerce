import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  // const user = JSON.parse(localStorage.getItem('user'))
  const token = localStorage.getItem('token')
  const userRole = localStorage.getItem('userRole')

  const navigate = useNavigate()

  const handleLogin = () => {
    navigate('/login')
  }
  const handleRegister = () => {
    navigate('/register')
  }
  const handleLogout = () => {
    localStorage.clear()
    navigate('/')

  }


  return (
    <div className='container'>
      <nav className='navbar navbar-expand-lg '>
          <Link className='navbar-brand' to='/'>
            Navbar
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
                <Link className='nav-link active' aria-current='page' to='/'>Home</Link>
              </li>
              {
                userRole === 'admin' && 
                  <> 
                    <li className='nav-item'>
                      <Link className='nav-link' to='/manage-product'>Manage Product</Link>
                    </li>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/products'>Products</Link>
                    </li>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/order'>Order</Link>
                    </li>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/about'>About</Link>
                    </li>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/contact'>Contact</Link>
                    </li>
                  </>              
              }
              {
                userRole === 'user' &&
                  <>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/about'>About</Link>
                    </li>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/products'>Products</Link>
                    </li>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/contact'>Contact</Link>
                    </li>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/add-to-cart'>Cart</Link>
                    </li>
                    <li className='nav-item'>
                      <Link className='nav-link' to='/order'>Order</Link>
                    </li>
                  </>
              }
            </ul>
            <div className='d-flex gap-3'>
              {token ? <div className="btn btn-danger" onClick={handleLogout}>Logout</div>
              :
              <>
              <div className="btn btn-success" onClick={handleLogin}>Login</div>
              <div className="btn btn-primary" onClick={handleRegister}>Register</div>
              </>
              }
              
            </div>
          </div>
      </nav>
    </div>
  )
}

export default Navbar
