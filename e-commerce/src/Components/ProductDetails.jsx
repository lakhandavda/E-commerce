import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import { useParams } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast'


const ProductDetails = () => {
    const { id } = useParams()
    const [productDetails, setProductDetails] = useState({})
    const userId = localStorage.getItem('userId')

    const fetchProductDetails = async () => {
    try {
        const { data } = await axios.get(`/product/product-detail/${id}`)
        setProductDetails(data.product)
        console.log(data.product)
    } catch (error) {
        console.log(error)
    }
    }
    useEffect(() => {
        fetchProductDetails()
    }, [])

    const handleAddToCart = async (id) => {
        try {
          const { data } = await axios.post('/cart/add', { productId: id, userId})
          toast.success(data.message)
    
        } catch (error) {
          toast.error(error.response.data.message)
          console.log(error)
        }
      }

  return (
    <div className="container">
        <Toaster />
        <div className="row">
            <div className="col-6">
                <img height={500} width={500} src={`${import.meta.env.VITE_REACT_APP_BACKEND_URL}/upload/${productDetails.productImage}`} />
            </div>
            <div className="col-6">
                <div>Name: {productDetails.productName}</div>
                <div>Price: ₹{productDetails.productPrice}</div>
                <div>Description: {productDetails.productDescription}</div>
                <button className='btn btn-primary' onClick={()=> handleAddToCart(productDetails._id)}>Add To Cart</button>
            </div>
        </div>
    </div>
  )
}

export default ProductDetails