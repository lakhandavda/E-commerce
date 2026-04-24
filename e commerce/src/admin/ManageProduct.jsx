import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast' 

function ManageProduct() {
  const [productName, setProductName]=useState('')
  const [productDescription, setProductDescription]=useState('')
  const [productPrice, setProductPrice]=useState('')
  const [productStock, setProductStock]=useState('')
  const [productImage, setProductImage]=useState()
  const [productList, setProductList] = useState([])
  const [preview, setPreview] = useState()
  const [editId, setEditId] = useState()
  const role = localStorage.getItem('userRole')

  const handleProduct = async(e) => {
    e.preventDefault()
    const formData = new FormData();
    formData.append('productName', productName)
    formData.append('productDescription', productDescription)
    formData.append('productPrice', productPrice)
    formData.append('stock', productStock)
    if (productImage) formData.append('productImage', productImage)

    try {
      if(editId){
        const { data } = await axios.put(`/product/edit/${editId}`,formData)
        toast(data.message)
      }
      else{
        const { data } = await axios.post('/product/add',formData)
        toast(data.message)
      }
      setProductName('')
      setProductDescription('')
      setProductPrice('')
      setProductStock('')
      setProductImage(null)
      setEditId(null)
      setPreview(null)
      fetchProducts()
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || 'Error saving product')
    }
  }

  const fetchProducts = async () => {
    try {
      // Vendors only see their own products; admins see all
      const url = role === 'vendor' ? '/product/my-products' : '/product/list'
      const { data } = await axios.get(url)
      setProductList(role === 'vendor' ? data.products : data.products)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    fetchProducts()
  }, [])

    const handleDelete = async (id) => {
      try {
        const {data} = await axios.delete(`/product/delete/${id}`)
        toast(data.message)
        console.log(data)
        fetchProducts()
      } catch (error) {
          console.log(error)
      }
    }
    const handleEdit = (item) => {
          setEditId(item._id)
          setProductName(item.productName)
          setProductDescription(item.productDescription)
          setProductPrice(item.productPrice)
          setProductStock(item.stock || '')
          setPreview(item.productImage)
    }


  return (
    <>
    <Toaster />
      <div className="container">
        <div className="row justify-content-center">
          <h1 className='text-center'>Manage Product</h1>
          <form className='col-6 ' onSubmit={handleProduct}>
            <div className="mb-3">
              <label htmlFor="exampleFormControlInput1" className="form-label">Product Name</label>
              <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="Product Name" value={productName} onChange={(e) => setProductName(e.target.value)} />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleFormControlInput1" className="form-label">Product Description</label>
              <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="Enter product description" value={productDescription} onChange={(e) => setProductDescription(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Product Price</label>
              <input type="number" className="form-control" placeholder="Enter product price" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Stock Quantity</label>
              <input type="number" className="form-control" placeholder="Enter stock quantity" value={productStock} onChange={(e) => setProductStock(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Product Image {editId && '(leave empty to keep existing)'}</label>
              <input type="file" className="form-control" onChange={(e) => setProductImage(e.target.files[0])} />
              {preview && <img src={`http://localhost:3000/upload/${preview}`} alt="" width={100} className="mt-2" />}
            </div>

            <button type="submit" className="btn btn-primary">{editId ? "Update Product" : "Add Product"}</button>
          </form>
        </div>
        
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Image</th>
              <th scope="col">Product Name</th>
              <th scope="col">Product Description</th>
              <th scope="col">Product Price</th>
              <th scope="col">Stock</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {
              productList == 0 ? 
              <h1 className='text-center'>No products found</h1> 
              :
              productList?.map((item) => (
                <tr key={item._id}>
                  <th scope="row">
                    <img src={`http://localhost:3000/upload/${item.productImage}`} alt="" width={100}/>
                  </th>
                  <td>{item.productName}</td>
                  <td>{item.productDescription}</td>
                  <td>{item.productPrice}</td>
                  <td>{item.stock ?? 0}</td>
                  <td>
                    <button className='btn btn-success me-3' onClick={() => handleEdit(item)}>Edit</button>
                    <button className='btn btn-danger' onClick={() => handleDelete(item._id)}>Delete</button>
                  </td>
                </tr>
              ))
                  
            }
          </tbody>
        </table>
      </div>
    </>
  )
}

export default ManageProduct