import axios from '../utils/axiosInstance'
import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';
import { Link } from 'react-router-dom';

function Register() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState('user')
  const [storeName, setStoreName] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()
    
    if (password !== confirmPassword) {
      return toast.error("Passwords do not match!")
    }

    try {
      const {data} = await axios.post('/register',{ fullName, email, phone, password, role, storeName});
      toast.success(data.message)
      setFullName('')
      setEmail('')
      setPhone('')
      setPassword('')
      setConfirmPassword('')
      setStoreName('')
      setRole('user')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <>
        <Toaster/>
       <div className='container mt-5 py-5'>
        <div className='row justify-content-center'>
          <form className='col-md-6 col-lg-4 shadow p-4 rounded bg-white' onSubmit={handleRegister}>
            <h2 className='text-center mb-4 text-success'>Join Green Grofers</h2>
             <div className='mb-3'>
              <label className='form-label'>Full Name</label>
              <input type='text' className='form-control' placeholder='Enter your full name' value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
            <div className='mb-3'>
              <label className='form-label'>Email address</label>
              <input type='email' className='form-control' placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className='mb-3'>
              <label className='form-label'>Phone Number</label>
              <input type='number' className='form-control' placeholder='Enter your phone number' value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
            <div className='mb-3'>
              <label className='form-label'>Password</label>
              <input type='password' className='form-control' placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className='mb-3'>
              <label className='form-label'>Confirm Password</label>
              <input type='password' className='form-control' placeholder='Confirm your password' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>

            <div className='mb-3'>
              <label className='form-label'>Register as</label>
              <select className='form-select' value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="user">Customer</option>
                <option value="vendor">Vendor</option>
              </select>
            </div>

            {role === 'vendor' && (
              <div className='mb-3'>
                <label className='form-label'>Store Name</label>
                <input type='text' className='form-control' placeholder='Enter your store name' value={storeName} onChange={(e) => setStoreName(e.target.value)} required />
              </div>
            )}
            
            <button type='submit' className='btn btn-success w-100 mb-3'>Register Now</button>
            <p className='text-center mb-0'>
              Already have an account? <Link to='/login' className='text-success text-decoration-none fw-bold'>Login</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}

export default Register