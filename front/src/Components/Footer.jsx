import React from 'react';

function Footer() {
  return (
    <footer className="container-fluid bg-dark text-white mt-5 p-4">
      
      <div className="row text-center text-md-start">
        {/* Logo & Description */}
        <div className="col-md-4 mb-3">
          <h5 className="mb-2">ElectroShop</h5>
          <p>Your one-stop shop for electronics. Quality products, fast delivery, and excellent customer support.</p>
        </div>

        {/* Contact Info */}
        <div className="col-md-4 mb-3">
          <h5 className="mb-2">Contact Us</h5>
          <p><i className="bi bi-geo-alt-fill me-2"></i> Damanhur, Egypt</p>
          <p><i className="bi bi-telephone-fill me-2"></i> +20 1061371534</p>
          <p><i className="bi bi-envelope-fill me-2"></i> info@electroshop.com</p>
        </div>

        {/* Social Media */}
        <div className="col-md-4 mb-3">
          <h5 className="mb-2">Follow Us</h5>
          <a href="#" className="text-white me-3 fs-4"><i className="bi bi-facebook"></i></a>
          <a href="#" className="text-white me-3 fs-4"><i className="bi bi-twitter"></i></a>
          <a href="#" className="text-white me-3 fs-4"><i className="bi bi-instagram"></i></a>
          <a href="#" className="text-white fs-4"><i className="bi bi-linkedin"></i></a>
        </div>
      </div>

      <hr className="bg-white" />

      <div className="text-center">
        &copy; {new Date().getFullYear()} ElectroShop Inc. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;