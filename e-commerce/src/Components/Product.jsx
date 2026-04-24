import React, { useEffect, useState } from 'react'
import Card from '../Reusable Components/Card'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'


const Product = () => {
  const [productList, setProductList] = useState([])
  const userId = localStorage.getItem('userId')
  const navigate = useNavigate()
  const fetchProducts =  async () => {
    try {
      const {data} = await axios.get("/product/list")
      setProductList(data.products)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchProducts()
  }, [])

  const handleAddToCart = async (item) => {
    try {
      const { data } = await axios.post('/cart/add', { productId: item._id, userId})
      toast.success(data.message)

    } catch (error) {
      toast.error(error.response.data.message)
      console.log(error)
    }
  }

  const handleProductDetail = (id) => {
    navigate(`/product-details/${id}`)
  }

  return (
    <>
    <Toaster />
      <div className='container'>
        <div className='row'>
          {
            productList?.map((item) => (
              <div className='col-4' key={item._id}>
                <Card handleProductDetail={() => handleProductDetail(item._id)} handleAddToCart={() => {handleAddToCart(item)}} name={item.productName} img={`${import.meta.env.VITE_REACT_APP_BACKEND_URL}/upload/${item.productImage}`} description={item.productDescription} price={item.productPrice} />
              </div>
            ))
          }
        </div>
      </div>
    </>
  )
}

export default Product
