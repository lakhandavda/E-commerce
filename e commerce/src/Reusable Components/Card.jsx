import React from 'react'
import toast from 'react-hot-toast';

function Card ({ id, name, img, description, price, handleAddToCart, handleProductDetail, handleAddToWishlist }) {

  return (
    <>
      <div className='card mb-4 shadow-sm h-100'>
        <img src={img} className='card-img-top' alt={name} style={{ height: '200px', objectFit: 'cover', cursor: 'pointer' }} onClick={handleProductDetail} />
        <div className='card-body d-flex flex-column'>
          <h5 className='card-title'>{name}</h5>
          <p className='card-text text-truncate'>{description}</p>
          <p className='card-text fw-bold text-success'>₹{price}</p>
          <div className="mt-auto d-grid gap-2">
            <button className='btn btn-primary btn-sm' onClick={(e) => { e.stopPropagation(); handleAddToCart(); }}>Add To Cart</button>
            <button className='btn btn-outline-danger btn-sm' onClick={(e) => { e.stopPropagation(); handleAddToWishlist(); }}>❤ Wishlist</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Card
