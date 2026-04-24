import React from 'react'

const Footer = () => {
  return (
    <footer className="py-4 border-top mt-5 bg-light">
      <div className="container text-center">
        <p className="text-muted mb-0">© {new Date().getFullYear()} Green Grofers. All rights reserved.</p>
        <div className="mt-2">
          <small className="text-muted mx-2">Privacy Policy</small>
          <small className="text-muted mx-2">Terms of Service</small>
        </div>
      </div>
    </footer>
  )
}

export default Footer
