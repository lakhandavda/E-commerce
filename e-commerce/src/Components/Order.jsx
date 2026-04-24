import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast from 'react-hot-toast'

function Order() {
  const [orders, setOrders] = useState()
  const role = localStorage.getItem('userRole')

  const fetchOrders = async () =>{
    try {
      if (role ==='admin'){
        const { data } = await axios.get('/order/admin/list')
        setOrders(data)
      }
      else{
        const { data } = await axios.get('/order/list')
        setOrders(data)
      }
    } catch (error) {
        toast.error(error)
    }

  }

  const handleStatusChange = async (orderId, field, value) => {
    try {
      const updates = { [field]: value }
      const { data } = await axios.patch(`/order/admin/${orderId}`, updates)
      setOrders(prev => prev.map(o => (o._id === data._id ? data : o)))
      toast.success('Order updated')
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Update failed')
    }
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchOrders()
  }, [])

  return (
    <div className="container">
        <div className="row">
          <div className="col-12">
            <h1>Your Orders</h1>
            {orders?.length > 0 ? (
              orders.map(order => (
                <div key={order._id} className="card mb-3">
                  <div className="card-header">
                    <h5>Razorpay Order ID: {order.orderId}</h5>
                    <p>Payment ID: {order.paymentId}</p>
                    <p>Order Status: {order.orderStatus}</p>
                    <p>Payment Status: {order.paymentStatus}</p>
                    <p>Total Amount: ₹{order.totalAmount}</p>

                    {role === 'admin' && (
                      <div className="d-flex align-items-center gap-3">
                        <div>
                          <label className="form-label">Order Status</label>
                          <select
                            className="form-select"
                            value={order.orderStatus}
                            onChange={e => handleStatusChange(order._id, 'orderStatus', e.target.value)}
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                        <div>
                          <label className="form-label">Payment Status</label>
                          <select
                            className="form-select"
                            value={order.paymentStatus}
                            onChange={e => handleStatusChange(order._id, 'paymentStatus', e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Paid">Paid</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="card-body">
                    {order.items.map(item => (
                      <div key={item.productId} className="d-flex align-items-center mb-2">
                        <img 
                          src={`${import.meta.env.VITE_REACT_APP_BACKEND_URL}/upload/${item.productImage}`} 
                          alt={item.productName} 
                          style={{ width: '100px', height: '100px', objectFit: 'cover' }} 
                          className="me-3"
                        />
                        <div>
                          <h6>{item.productName}</h6>
                          <p>{item.productDescription}</p>
                          <p>Price: ₹{item.productPrice}</p>
                          <p>Quantity: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p>No orders found.</p>
            )}
          </div>
        </div>
    </div>
  )
}

export default Order