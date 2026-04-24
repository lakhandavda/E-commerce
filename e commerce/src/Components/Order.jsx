import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

function Order() {
  const [orders, setOrders] = useState([])
  const role = localStorage.getItem('userRole')
  const userId = localStorage.getItem('userId')

  const fetchOrders = async () =>{
    try {
      let url = '/order/list'
      if (role === 'admin') url = '/order/admin/list'
      else if (role === 'vendor') url = '/order/vendor/list'
      
      const { data } = await axios.get(url)
      setOrders(data)
    } catch (error) {
        toast.error('Error fetching orders')
    }
  }

  const handleStatusChange = async (orderId, field, value) => {
    try {
      const updates = { [field]: value }
      const { data } = await axios.patch(`/order/status/${orderId}`, updates)
      setOrders(prev => prev.map(o => (o._id === data._id ? { ...o, ...data } : o)))
      toast.success('Order status updated')
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Update failed')
    }
  }

  const generateInvoice = (order) => {
    const doc = new jsPDF()
    doc.setFontSize(20)
    doc.text('Green Grofers Invoice', 105, 20, { align: 'center' })
    
    doc.setFontSize(12)
    doc.text(`Order ID: ${order.orderId}`, 20, 40)
    doc.text(`Payment ID: ${order.paymentId}`, 20, 50)
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 20, 60)
    doc.text(`User: ${order.userId?.fullName || 'N/A'} (${order.userId?.email || ''})`, 20, 70)

    const tableRows = order.items.map(item => [
      item.productName,
      item.quantity,
      `INR ${item.productPrice}`,
      `INR ${item.quantity * item.productPrice}`
    ])

    autoTable(doc, {
      startY: 80,
      head: [['Product', 'Quantity', 'Price', 'Total']],
      body: tableRows,
    })

    doc.text(`Total Amount: INR ${order.totalAmount}`, 20, doc.lastAutoTable.finalY + 20)
    doc.save(`Invoice_${order.orderId}.pdf`)
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  return (
    <div className="container mt-4">
        <Toaster />
        <h1 className="mb-4">Order Management</h1>
        <div className="row">
          <div className="col-12">
            {orders?.length > 0 ? (
              orders.map(order => (
                <div key={order._id} className="card mb-4 shadow-sm">
                  <div className="card-header bg-light d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-0">Order ID: {order.orderId}</h6>
                      <small className="text-muted">Placed on: {new Date(order.createdAt).toLocaleString()}</small>
                    </div>
                    <button className="btn btn-outline-primary btn-sm" onClick={() => generateInvoice(order)}>Download Invoice (PDF)</button>
                  </div>
                  <div className="card-body">
                    <div className="row mb-3">
                      <div className="col-md-3"><strong>Status:</strong> <span className="badge bg-info">{order.orderStatus}</span></div>
                      <div className="col-md-3"><strong>Payment:</strong> <span className={`badge ${order.paymentStatus === 'Paid' ? 'bg-success' : 'bg-warning'}`}>{order.paymentStatus}</span></div>
                      <div className="col-md-3"><strong>Final Amount:</strong> ₹{order.totalAmount}</div>
                    </div>

                    {(role === 'admin' || role === 'vendor') && (
                      <div className="row mb-3 bg-light p-3 rounded">
                        <div className="col-md-4">
                          <label className="form-label small fw-bold">Update Order Status</label>
                          <select
                            className="form-select form-select-sm"
                            value={order.orderStatus}
                            onChange={e => handleStatusChange(order._id, 'orderStatus', e.target.value)}
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>
                    )}

                    <div className="border-top pt-3">
                      {order.items.map(item => (
                        <div key={item.productId} className="d-flex align-items-center mb-3">
                          <img 
                            src={`http://localhost:3000/upload/${item.productImage}`} 
                            alt={item.productName} 
                            style={{ width: '60px', height: '60px', objectFit: 'cover' }} 
                            className="rounded me-3 border"
                          />
                          <div className="flex-grow-1">
                            <h6 className="mb-0">{item.productName}</h6>
                            <small className="text-muted">₹{item.productPrice} x {item.quantity}</small>
                          </div>
                          <div className="text-end fw-bold">₹{item.productPrice * item.quantity}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-5">
                <p className="text-muted">No orders found.</p>
              </div>
            )}
          </div>
        </div>
    </div>
  )
}

export default Order