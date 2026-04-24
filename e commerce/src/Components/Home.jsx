import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from '../utils/axiosInstance'

const Home = () => {
  const [products, setProducts] = useState([])

  useEffect(() => {
    axios.get('/product/list')
      .then(r => setProducts(r.data.products?.slice(0, 8) || []))
      .catch(() => {})
  }, [])

  return (
    <div className="pb-5">
      {/* Simple Hero */}
      <section className="bg-success text-white py-5 mb-5">
        <div className="container">
          <div className="row align-items-center py-4">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold mb-3">Fresh Groceries Delivered to Your Door</h1>
              <p className="lead mb-4">Quality products from local vendors at the best prices.</p>
              <Link to="/products" className="btn btn-light btn-lg px-4">Shop Now</Link>
            </div>
            <div className="col-md-6 text-center d-none d-md-block">
              <span style={{ fontSize: '10rem' }}>🥦</span>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Product Grid */}
      <div className="container">
        <h2 className="mb-4">Featured Products</h2>
        <div className="row g-4">
          {products.map(item => (
            <div key={item._id} className="col-6 col-md-4 col-lg-3">
              <Link to={`/product-details/${item._id}`} className="text-decoration-none">
                <div className="card h-100 border shadow-sm">
                  <img
                    src={`http://localhost:3000/upload/${item.productImage}`}
                    className="card-img-top"
                    alt={item.productName}
                    style={{ height: '180px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h6 className="card-title text-dark">{item.productName}</h6>
                    <p className="card-text fw-bold text-success">₹{item.productPrice}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <Link to="/products" className="btn btn-outline-success">View All Products</Link>
        </div>
      </div>
    </div>
  )
}

export default Home