import React from 'react'

function About() {
  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10">
          <div className="text-center mb-5">
            <h1 className="display-4">About Our E-Commerce Store</h1>
            <p className="lead">Discover the story behind our fashion-forward online shopping experience.</p>
          </div>
          
          <div className="row">
            <div className="col-12 col-md-6 mb-4">
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h3 className="card-title">Our Mission</h3>
                  <p className="card-text">
                    To provide high-quality fashion products at affordable prices, making style accessible to everyone. 
                    We believe that fashion should be inclusive, sustainable, and fun.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-6 mb-4">
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h3 className="card-title">Our Story</h3>
                  <p className="card-text">
                    Founded in 2026, our e-commerce platform started with a simple idea: to revolutionize online shopping 
                    with seamless user experience, secure payments, and fast delivery. Today, we're proud to serve thousands 
                    of fashion enthusiasts worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="row">
            <div className="col-12 col-md-4 mb-4">
              <div className="card text-center h-100 shadow">
                <div className="card-body">
                  <h4 className="card-title">Quality Products</h4>
                  <p className="card-text">Carefully curated collection of trendy and timeless fashion items.</p>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-4 mb-4">
              <div className="card text-center h-100 shadow">
                <div className="card-body">
                  <h4 className="card-title">Secure Shopping</h4>
                  <p className="card-text">Safe and secure payment processing with multiple payment options.</p>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-4 mb-4">
              <div className="card text-center h-100 shadow">
                <div className="card-body">
                  <h4 className="card-title">Fast Delivery</h4>
                  <p className="card-text">Quick and reliable shipping to get your orders to you as soon as possible.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-5">
            <h2>Why Choose Us?</h2>
            <p className="lead">
              We're committed to providing an exceptional shopping experience with customer satisfaction as our top priority.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About