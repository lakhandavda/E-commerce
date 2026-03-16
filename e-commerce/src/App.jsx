import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import Product from './Components/Product'
import Navbar from './Layout/Navbar'
import NoPage from './Components/NoPage'
import About from './Components/About'
import Contact from './Components/Contact'
import Register from './Layout/Register'
import Login from './Layout/Login'
import ManageProduct from './admin/ManageProduct'
import ProtectedRoute from './Route/ProtectedRoute'
import AdminRoute from './Route/AdminRoute'
import AddToCart from './Components/AddToCart'
import ProductDetails from './Components/ProductDetails'
import Order from "./Components/Order"


const App = () => {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Product />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/manage-product' element={
          <ProtectedRoute>
            <AdminRoute>
              <ManageProduct />
            </AdminRoute>
          </ProtectedRoute>
        } />
        <Route path='/add-to-cart' element={<AddToCart />} />
        <Route path='/order' element={<Order />} />
        <Route path='/product-details/:id' element={<ProductDetails />} />
        <Route path='*' element={<NoPage />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App