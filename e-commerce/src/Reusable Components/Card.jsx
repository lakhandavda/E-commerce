import React from 'react'

function Card ({ name, img, description, price, handleAddToCart, handleProductDetail }) {

  return (
    <>
      <div className='card' onClick={handleProductDetail}>
        <img src={img} className='card-img-top' alt='...' />
        <div className='card-body'>
          <h5 className='card-title'>{name}</h5>
          <p className='card-text'>{description}</p>
          <p className='card-text'>₹{price}</p>
          <button className='btn btn-primary' onClick={handleAddToCart}>Add To Cart</button>
        </div>
      </div>
    </>
  )
}

export default Card
