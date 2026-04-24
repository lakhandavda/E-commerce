import React, { useEffect, useState } from 'react'
import axios from '../utils/axiosInstance'
import toast, { Toaster } from 'react-hot-toast' 

function ManageProduct() {
  const [productName, setProductName]=useState()
  const [productDescription, setProductDescription]=useState()
  const [productPrice, setProductPrice]=useState()
  const [productImage, setProductImage]=useState()
  const [productList, setProductList] = useState([])
  const [preview, setPreview] = useState()
  const [editId, setEditId] = useState()

  const handleProduct = async(e) => {
    e.preventDefault()
    const formData = new FormData();
    formData.append('productName', productName)
    formData.append('productDescription', productDescription)
    formData.append('productPrice', productPrice)
    formData.append('productImage', productImage)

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
      setProductImage('')
      fetchProducts()
    } catch (error) {
      console.log(error)
    }
  }

  const fetchProducts =  async () => {
      try {
        const {data} = await axios.get("/product/list")

        setProductList(data.products)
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
              <label htmlFor="exampleFormControlInput1" className="form-label">Product Price</label>
              <input type="number" className="form-control" id="exampleFormControlInput1" placeholder="Enter product price" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleFormControlInput1" className="form-label">Product Image</label>
              <input type="file" className="form-control" id="exampleFormControlInput1" placeholder="" onChange={(e) => setProductImage(e.target.files[0])} />
              {
                preview && <img src={`${import.meta.env.VITE_REACT_APP_BACKEND_URL}/upload/${preview}`} alt="" width={100} />
              }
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
                    <img src={`${import.meta.env.VITE_REACT_APP_BACKEND_URL}/upload/${item.productImage}`} alt="" width={100}/>
                  </th>
                  <td>{item.productName}</td>
                  <td>{item.productDescription}</td>
                  <td>{item.productPrice}</td>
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