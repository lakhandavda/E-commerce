import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import axios from '../utils/axiosInstance'
import { useNavigate, Link } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async e => {
    e.preventDefault()
    try {
      const { data } = await axios.post('/login', { email, password })
      toast.success(data.message)

      localStorage.setItem('userEmail', data.user.email)
      localStorage.setItem('token', data.token)
      localStorage.setItem('userId', data.user._id)
      localStorage.setItem('userRole', data.user.role)

      navigate('/')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
    }
  }

  return (
    <>
      <Toaster />
      <div className='container mt-5 py-5'>
        <div className='row justify-content-center'>
          <form
            className='col-md-6 col-lg-4 shadow p-4 rounded bg-white'
            onSubmit={handleLogin}
          >
            <h2 className='text-center mb-4 text-success'>Login to Green Grofers</h2>
            <div className='mb-3'>
              <label className='form-label'>Email address</label>
              <input
                type='email'
                className='form-control'
                placeholder='Enter your email'
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div className='mb-3'>
              <label className='form-label'>Password</label>
              <input
                type='password'
                className='form-control'
                placeholder='Enter your password'
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <button type='submit' className='btn btn-success w-100 mb-3'>
              Login
            </button>
            <p className='text-center mb-0'>
              Don't have an account? <Link to='/register' className='text-success text-decoration-none fw-bold'>Register</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login
