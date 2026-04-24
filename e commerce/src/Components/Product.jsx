import React, { useEffect, useState, useCallback } from 'react'
import Card from '../Reusable Components/Card'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const Product = () => {
  const [productList, setProductList] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sort, setSort] = useState('')
  const userId = localStorage.getItem('userId')
  const navigate = useNavigate()

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get('/category/list')
      setCategories(data)
    } catch { /* silent */ }
  }

  const fetchProducts = useCallback(async () => {
    try {
      const hasFilter = search || category || minPrice || maxPrice || sort
      const params = new URLSearchParams()
      if (search) params.append('q', search)
      if (category) params.append('category', category)
      if (minPrice) params.append('minPrice', minPrice)
      if (maxPrice) params.append('maxPrice', maxPrice)
      if (sort) params.append('sort', sort)

      const url = hasFilter ? `/product/search?${params}` : '/product/list'
      const { data } = await axios.get(url)
      setProductList(hasFilter ? data.products : data.products)
    } catch (error) {
      console.log(error)
    }
  }, [search, category, minPrice, maxPrice, sort])

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => { fetchProducts() }, 400)
    return () => clearTimeout(timer)
  }, [fetchProducts])

  useEffect(() => { fetchCategories() }, [])

  const handleReset = () => {
    setSearch(''); setCategory(''); setMinPrice(''); setMaxPrice(''); setSort('')
  }

  const handleAddToCart = async (item) => {
    try {
      const { data } = await axios.post('/cart/add', { productId: item._id, userId })
      toast.success(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login to add to cart')
    }
  }

  const handleAddToWishlist = async (productId) => {
    try {
      if (!userId) return toast.error('Please login first')
      await axios.post('/wishlist/add', { userId, productId })
      toast.success('Added to wishlist')
    } catch { toast.error('Error adding to wishlist') }
  }

  const handleProductDetail = (id) => navigate(`/product-details/${id}`)

  return (
    <>
      <Toaster />
      <div className='container mt-4'>

        {/* Filters */}
        <div className="card shadow-sm p-3 mb-4">
          <div className="row g-2 align-items-end">
            <div className="col-md-4">
              <label className="form-label small fw-semibold mb-1">Search Products</label>
              <input
                className="form-control"
                placeholder="🔍  Type to search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label small fw-semibold mb-1">Category</label>
              <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label small fw-semibold mb-1">Min Price (₹)</label>
              <input type="number" className="form-control" placeholder="0" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
            </div>
            <div className="col-md-2">
              <label className="form-label small fw-semibold mb-1">Max Price (₹)</label>
              <input type="number" className="form-control" placeholder="Any" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
            </div>
            <div className="col-md-1">
              <label className="form-label small fw-semibold mb-1">Sort</label>
              <select className="form-select" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="">Default</option>
                <option value="price_asc">Price ↑</option>
                <option value="price_desc">Price ↓</option>
              </select>
            </div>
            <div className="col-md-1">
              <button className="btn btn-outline-secondary w-100" onClick={handleReset} title="Reset filters">✕ Reset</button>
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="text-muted small mb-3">{productList?.length || 0} product{productList?.length !== 1 ? 's' : ''} found</p>

        <div className='row'>
          {productList?.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">No products match your search.</p>
              <button className="btn btn-outline-success" onClick={handleReset}>Clear Filters</button>
            </div>
          ) : (
            productList?.map((item) => (
              <div className='col-md-4 col-lg-3' key={item._id}>
                <Card
                  handleProductDetail={() => handleProductDetail(item._id)}
                  handleAddToCart={() => handleAddToCart(item)}
                  handleAddToWishlist={() => handleAddToWishlist(item._id)}
                  name={item.productName}
                  img={`http://localhost:3000/upload/${item.productImage}`}
                  description={item.productDescription}
                  price={item.productPrice}
                  category={item.category?.name}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </>
  )
}

export default Product
