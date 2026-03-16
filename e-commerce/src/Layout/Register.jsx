import axios from 'axios'
import React, { useState } from 'react'
// import { ToastContainer, toast } from 'react-toastify';
import toast, { Toaster } from 'react-hot-toast';

function Register() {
  const [fullName, setFullName] = useState()
  const [email, setEmail] = useState()
  const [phone, setPhone] = useState()
  const [password, setPassword] = useState()

  const handleRegister = async (e) => {
    e.preventDefault()
    console.log(fullName, email, phone, password)

    try {
      const {data} = await axios.post('http://localhost:3000/register',{ fullName, email, phone, password});
      toast(data.message)
      setFullName('')
      setEmail('')
      setPhone('')
      setPassword('')
    } catch (error) {
      console.log(error)
      toast(error.response.data.message)
    }

  }
  return (
    <>
        <Toaster/>
       <div className='container'>
        <div className='row justify-content-center ' style={{padding:'50px'}}>
          <form className='col-4' onSubmit={handleRegister} style={{border:'1px solid', padding:'50px', borderRadius:"20px"}}>
            <h1 className='text-center'>Register</h1>
             <div className='mb-3'>
              <label className='form-label'>
                Full Name
              </label>
              <input
                type='text'
                className='form-control'
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              
            </div>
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
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              
            </div>
            <div className='mb-3'>
              <label htmlFor='exampleInputPhone1' className='form-label'>
                Phone Number
              </label>
              <input
                type='number'
                className='form-control'
                id='exampleInputPhone1'
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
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
                onChange={(e) => setPassword(e.target.value)}
                required
              />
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

export default Register