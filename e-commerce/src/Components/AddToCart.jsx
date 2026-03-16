import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'


const AddToCart = () => {
    const [cart, setCart] = useState([])

    const fetchAddToCart =  async () => {
    try {
      const {data} = await axios.get(`/cart/list`)
      console.log(data)
      setCart(data)
    } catch (error) {
      console.log(error)
      if (error.response?.status === 404) {
        setCart(null)
      }
    }
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchAddToCart()
  }, [])
  const updateQuantity = async (productId, quantity) => {
    try {
        const {data} = await axios.put(`/cart/update/${productId}`, { quantity })
        console.log(data)
        toast.success(data.message)
        fetchAddToCart()
    }
    catch (error) {
        console.log(error)
        toast.error(error.response.data.message)

    }
  }
  const handlePayment = async (amounts) => {
        try {
            // Create order via backend
            const response = await axios.post('/order/create-order', {
                amount: amounts, // Amount in rupees
                currency: 'INR',
            });

            const { id: order_id, amount, currency } = response.data;

            // Set up RazorPay options
            const options = {
                key: "rzp_test_SRSdKwT4SY4MAu", // Replace with your RazorPay Key ID
                amount: amount,
                currency: currency,
                name: "E-Commerce App",
                description: "Test Transaction",
                order_id: order_id,
                handler: async (response) => {
                    const {data} = await axios.post('/order/verify-payment', response);
                    toast.success(data.message)
                    fetchAddToCart();

                    // toast.success(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
                },
                prefill: {
                    name: "John Doe",
                    email: "john.doe@example.com",
                    contact: "9999999999",
                },
                theme: {
                    color: "#000000",
                },
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        } catch (error) {
            console.error('Payment initiation failed:', error);
        }
    };


  return (
    <>  
        <Toaster />
        <div className="container">
            {
                cart?.items?.length > 0 ?
                <div className="row">
                <div className="col-12 col-md-8">
                    <div className="row">
                        {
                            cart?.items?.map((item) =>(
                                <div key={item.productId} className="col-12 mb-3">
                                    <div className="card h-100">
                                        <div className="card-body d-flex align-items-center">
                                            <img 
                                                height={150} 
                                                width={150} 
                                                src={`${import.meta.env.VITE_REACT_APP_BACKEND_URL}/upload/${item.productImage}`} 
                                                className="img-fluid rounded me-3" 
                                                alt={item.productName}
                                            />
                                            <div className="flex-grow-1">
                                                <h5 className="card-title">{item.productName}</h5>
                                                <p className="card-text text-muted">{item.productDescription}</p>
                                                <p className="card-text fw-bold">Price: ₹{item.productPrice}</p>
                                                <div className="d-flex align-items-center">
                                                    <button 
                                                        className="btn btn-outline-secondary btn-sm me-2" 
                                                        onClick={() => updateQuantity(item.productId, item.quantity-1)}
                                                    >
                                                        -
                                                    </button>
                                                    <span className="mx-2 fw-bold">{item.quantity}</span>
                                                    <button 
                                                        className="btn btn-outline-secondary btn-sm me-3" 
                                                        onClick={() => updateQuantity(item.productId, item.quantity+1)}
                                                    >
                                                        +
                                                    </button>
                                                    <button 
                                                        className="btn btn-danger btn-sm" 
                                                        onClick={() => updateQuantity(item.productId, 0)}
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <div className="col-12 col-md-4">
                    <div className="card">
                        <div className="card-header bg-primary text-white">
                            <h4 className="card-title mb-0">Order Summary</h4>
                        </div>
                        <div className="card-body">
                            <h5>Total Amount: ₹{cart?.totalAmount}</h5>
                            <button 
                                className="btn btn-success w-100 mt-3" 
                                onClick={() => handlePayment(cart?.totalAmount)}
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            : <h1 className='text-center'>No Product in Cart</h1>
            }
        </div>
    </>
  )
}

export default AddToCart