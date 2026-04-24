import React from 'react'

function Contact() {
  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white text-center">
              <h2>Contact Us</h2>
            </div>
            <div className="card-body">
              <p className="lead text-center mb-4">
                We'd love to hear from you! Reach out with any questions, feedback, or inquiries.
              </p>
              
              <div className="row">
                <div className="col-12 col-md-6">
                  <h4>Get in Touch</h4>
                  <div className="mb-3">
                    <strong>Email:</strong> support@ecommerceapp.com
                  </div>
                  <div className="mb-3">
                    <strong>Phone:</strong>
                  </div>
                  <div className="mb-3">
                    <strong>Address:</strong><br />
                    123 Fashion Street<br />
                    Style City, SC 12345
                  </div>
                  <div className="mb-3">
                    <strong>Business Hours:</strong><br />
                    Mon - Fri: 9:00 AM - 6:00 PM<br />
                    Sat: 10:00 AM - 4:00 PM<br />
                    Sun: Closed
                  </div>
                </div>
                
                <div className="col-12 col-md-6">
                  <h4>Send us a Message</h4>
                  <form>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">Name</label>
                      <input type="text" className="form-control" id="name" placeholder="Your Name" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input type="email" className="form-control" id="email" placeholder="your@email.com" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input type="text" className="form-control" id="subject" placeholder="Subject" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea className="form-control" id="message" rows="4" placeholder="Your message..."></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Send Message</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact