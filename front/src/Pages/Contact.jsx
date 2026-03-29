import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",email: "",message: ""});

  const handleChange = (e) => {
    setFormData({
      ...formData,[e.target.name]: e.target.value,});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent 💌");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Contact Us</h2>

      <div className="row">
        <div className="col-md-6 mb-4">
          <h5>Get in Touch</h5>
          <p>
            <i className="bi bi-geo-alt-fill me-2"></i> Damanhur, Egypt
          </p>
          <p>
            <i className="bi bi-telephone-fill me-2"></i> +20 1061371534
          </p>
          <p>
            <i className="bi bi-envelope-fill me-2"></i> info@electroshop.com
          </p>
        </div>

        <div className="col-md-6">
          <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm">
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" required/>
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" required/>
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea name="message" value={formData.message}onChange={handleChange} className="form-control" rows="4" required ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;