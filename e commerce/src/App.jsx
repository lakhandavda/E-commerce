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
import VendorRoute from './Route/VendorRoute'
import AdminOrVendorRoute from './Route/AdminOrVendorRoute'
import AddToCart from './Components/AddToCart'
import ProductDetails from './Components/ProductDetails'
import Order from "./Components/Order"
import Wishlist from './Components/Wishlist'
import Support from './Components/Support'
import AdminDashboard from './admin/AdminDashboard'
import VendorDashboard from './vendor/VendorDashboard'
import ProfilePage from './Components/ProfilePage'
import CategoryManagement from './admin/CategoryManagement'
import UserManagement from './admin/UserManagement'
import SupportManagement from './admin/SupportManagement'
import VendorAnalytics from './vendor/VendorAnalytics'
import Footer from './Layout/Footer'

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

        {/* Shared: Admin + Vendor */}
        <Route path='/manage-product' element={
          <ProtectedRoute><AdminOrVendorRoute><ManageProduct /></AdminOrVendorRoute></ProtectedRoute>
        } />

        {/* Admin-only */}
        <Route path='/admin-dashboard' element={
          <ProtectedRoute><AdminRoute><AdminDashboard /></AdminRoute></ProtectedRoute>
        } />
        <Route path='/category-management' element={
          <ProtectedRoute><AdminRoute><CategoryManagement /></AdminRoute></ProtectedRoute>
        } />
        <Route path='/user-management' element={
          <ProtectedRoute><AdminRoute><UserManagement /></AdminRoute></ProtectedRoute>
        } />
        <Route path='/support-management' element={
          <ProtectedRoute><AdminRoute><SupportManagement /></AdminRoute></ProtectedRoute>
        } />

        {/* Vendor-only */}
        <Route path='/vendor-dashboard' element={
          <ProtectedRoute><VendorRoute><VendorDashboard /></VendorRoute></ProtectedRoute>
        } />
        <Route path='/vendor-analytics' element={
          <ProtectedRoute><VendorRoute><VendorAnalytics /></VendorRoute></ProtectedRoute>
        } />

        {/* User */}
        <Route path='/profile' element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path='/add-to-cart' element={<AddToCart />} />
        <Route path='/order' element={<Order />} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/support' element={<Support />} />
        <Route path='/product-details/:id' element={<ProductDetails />} />
        <Route path='*' element={<NoPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App