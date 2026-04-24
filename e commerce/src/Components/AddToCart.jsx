import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'
import { Link } from 'react-router-dom'

const AddToCart = () => {
    const [cart, setCart] = useState(null)
    const [addresses, setAddresses] = useState([])
    const [selectedAddress, setSelectedAddress] = useState(null)

    const fetchAddToCart = async () => {
        try {
            const { data } = await axios.get('/cart/list')
            setCart(data)
        } catch (error) {
            if (error.response?.status === 404) setCart(null)
        }
    }

    const fetchAddresses = async () => {
        try {
            const { data } = await axios.get('/user/addresses')
            setAddresses(data)
            if (data.length > 0) setSelectedAddress(data[0]._id)
        } catch { /* silent */ }
    }

    useEffect(() => {
        fetchAddToCart()
        fetchAddresses()
    }, [])

    const updateQuantity = async (productId, quantity) => {
        try {
            const { data } = await axios.put(`/cart/update/${productId}`, { quantity })
            toast.success(data.message)
            fetchAddToCart()
        } catch (error) {
            toast.error(error.response?.data?.message || 'Update failed')
        }
    }

    const handlePayment = async (amounts) => {
        // Guard: must select an address
        if (!selectedAddress) {
            toast.error('Please select a delivery address before checkout.')
            return
        }

        try {
            const response = await axios.post('/order/create-order', {
                amount: amounts,
                currency: 'INR',
            })

            const { id: order_id, amount, currency } = response.data
            const chosen = addresses.find(a => a._id === selectedAddress)

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY,
                amount,
                currency,
                name: 'Green Grofers',
                description: `Deliver to: ${chosen?.street}, ${chosen?.city}`,
                order_id,
                handler: async (response) => {
                    const { data } = await axios.post('/order/verify-payment', {
                        ...response,
                        deliveryAddress: chosen
                    })
                    toast.success(data.message)
                    fetchAddToCart()
                },
                prefill: {
                    name: localStorage.getItem('userEmail') || '',
                    email: localStorage.getItem('userEmail') || '',
                    contact: '',
                },
                theme: { color: '#198754' },
            }

            const paymentObject = new window.Razorpay(options)
            paymentObject.open()
        } catch (error) {
            console.error('Payment initiation failed:', error)
            toast.error('Payment failed. Please try again.')
        }
    }

    return (
        <>
            <Toaster />
            <div className="container mt-4">
                {cart?.items?.length > 0 ? (
                    <div className="row g-4">
                        {/* Cart Items */}
                        <div className="col-12 col-md-8">
                            <h5 className="fw-bold mb-3">🛒 Cart Items</h5>
                            {cart.items.map((item) => (
                                <div key={item.productId} className="card mb-3 shadow-sm">
                                    <div className="card-body d-flex align-items-center">
                                        <img
                                            height={100}
                                            width={100}
                                            src={`http://localhost:3000/upload/${item.productImage}`}
                                            className="rounded me-3 border"
                                            alt={item.productName}
                                            style={{ objectFit: 'cover' }}
                                        />
                                        <div className="flex-grow-1">
                                            <h6 className="card-title mb-1">{item.productName}</h6>
                                            <p className="card-text text-muted small mb-2">{item.productDescription}</p>
                                            <p className="fw-bold text-success mb-2">₹{item.productPrice} × {item.quantity} = ₹{item.productPrice * item.quantity}</p>
                                            <div className="d-flex align-items-center gap-2">
                                                <button className="btn btn-outline-secondary btn-sm" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                                                <span className="fw-bold px-1">{item.quantity}</span>
                                                <button className="btn btn-outline-secondary btn-sm" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                                                <button className="btn btn-outline-danger btn-sm ms-2" onClick={() => updateQuantity(item.productId, 0)}>Remove</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary + Address */}
                        <div className="col-12 col-md-4">
                            {/* Delivery Address */}
                            <div className="card shadow-sm mb-3">
                                <div className="card-header fw-semibold bg-light">
                                    📍 Delivery Address
                                </div>
                                <div className="card-body">
                                    {addresses.length === 0 ? (
                                        <div className="text-center py-2">
                                            <p className="text-muted small mb-2">No saved addresses found.</p>
                                            <Link to="/profile" className="btn btn-outline-success btn-sm">
                                                + Add Address in Profile
                                            </Link>
                                        </div>
                                    ) : (
                                        addresses.map(a => (
                                            <div
                                                key={a._id}
                                                className={`border rounded p-2 mb-2 cursor-pointer ${selectedAddress === a._id ? 'border-success bg-success bg-opacity-10' : ''}`}
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => setSelectedAddress(a._id)}
                                            >
                                                <div className="d-flex align-items-start gap-2">
                                                    <input
                                                        type="radio"
                                                        name="address"
                                                        checked={selectedAddress === a._id}
                                                        onChange={() => setSelectedAddress(a._id)}
                                                        className="mt-1"
                                                    />
                                                    <div>
                                                        <span className={`badge mb-1 ${a.label === 'Home' ? 'bg-success' : a.label === 'Work' ? 'bg-primary' : 'bg-secondary'}`}>{a.label}</span>
                                                        <p className="mb-0 small">{a.street}</p>
                                                        <p className="mb-0 small text-muted">{a.city}, {a.state} – {a.pincode}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="card shadow-sm">
                                <div className="card-header bg-success text-white">
                                    <h6 className="card-title mb-0">Order Summary</h6>
                                </div>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="text-muted">Items</span>
                                        <span>{cart.items.length}</span>
                                    </div>
                                    <div className="d-flex justify-content-between mb-3 fw-bold fs-5">
                                        <span>Total</span>
                                        <span className="text-success">₹{cart.totalAmount}</span>
                                    </div>

                                    {!selectedAddress && addresses.length > 0 && (
                                        <p className="text-danger small mb-2">⚠ Please select a delivery address.</p>
                                    )}

                                    <button
                                        className="btn btn-success w-100"
                                        onClick={() => handlePayment(cart.totalAmount)}
                                        disabled={addresses.length === 0 || !selectedAddress}
                                    >
                                        {addresses.length === 0
                                            ? '⚠ Add Address First'
                                            : 'Proceed to Checkout →'}
                                    </button>

                                    {addresses.length === 0 && (
                                        <Link to="/profile" className="btn btn-outline-success w-100 mt-2 btn-sm">
                                            Go to Profile → Add Address
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-5">
                        <h4 className="text-muted">🛒 Your cart is empty</h4>
                        <Link to="/products" className="btn btn-success mt-3">Browse Products</Link>
                    </div>
                )}
            </div>
        </>
    )
}

export default AddToCart
