import React, { useState } from "react";

function Checkout() {
    const [formData, setFormData] = useState({
        name: "",email: "",address: "",phone: "",});
        const handleChange = (e) => {
            setFormData({...formData,[e.target.name]: e.target.value,});
        };
        const handleSubmit = (e) => {
            e.preventDefault();
            alert("Order placed successfully! Thank you for shopping 🛒");
    // هنا ممكن بعدين تضيفي إعادة توجيه لصفحة Home أو Cart فار
      };
      return (
      <div className="container mt-5">
        <h2 className="mb-4 text-center">Checkout</h2>
        <div className="row justify-content-center">
            <div className="col-md-6">
                <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm">
                    <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input type="text"name="name" value={formData.name} onChange={handleChange} className="form-control" required/>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" required/>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Address</label>
                        <textarea name="address" value={formData.address} onChange={handleChange} className="form-control" rows="3" required></textarea>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Phone</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-control" required/>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Place Order</button>
                </form>
            </div>
        </div>
    </div>
  );
}

export default Checkout;