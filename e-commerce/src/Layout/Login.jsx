import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()
  const navigate = useNavigate()

  const handleLogin = async e => {
    try {
      e.preventDefault()
      const { data } = await axios.post('http://localhost:3000/login', {email,password})
      toast(data.message)

      // localStorage.setItem("user", JSON.stringify({userId: data.user._id, userEmail: data.user.email, token: data.token}))
      localStorage.setItem('userEmail', data.user.email)
      localStorage.setItem('token', data.token)
      localStorage.setItem('userId', data.user._id)
      localStorage.setItem('userRole', data.user.role)

      navigate('/')
    } catch (error) {
      console.log(error)
      toast(error.response.data.message)
    }
  }

  return (
    <>
      <Toaster />
      <div className='container'>
        <div
          className='row justify-content-center '
          style={{ padding: '50px' }}
        >
          <form
            className='col-4'
            onSubmit={handleLogin}
            style={{
              border: '1px solid',
              padding: '50px',
              borderRadius: '20px'
            }}
          >
            <h1 className='text-center'>Login</h1>
            <div className='mb-3'>
              <label htmlFor='exampleInputEmail1' className='form-label'>
                Email address
              </label>
              <input
                type='email'
                className='form-control'
                id='exampleInputEmail1'
                aria-describedby='emailHelp'
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <div id='emailHelp' className='form-text'>
                We'll never share your email with anyone else.
              </div>
            </div>
            <div className='mb-3'>
              <label htmlFor='exampleInputPassword1' className='form-label'>
                Password
              </label>
              <input
                type='password'
                className='form-control'
                id='exampleInputPassword1'
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <div className='mb-3 form-check'>
              <input
                type='checkbox'
                className='form-check-input'
                id='exampleCheck1'
              />
              <label className='form-check-label' htmlFor='exampleCheck1'>
                Check me out
              </label>
            </div>
            <button type='submit' className='btn btn-primary'>
              Submit
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login
