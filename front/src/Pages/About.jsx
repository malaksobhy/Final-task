import React from "react";

function About() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">About ElectroShop</h2>

      <div className="row align-items-center">
        <div className="col-md-6">
          <img src="/images/OIP.webp"
          alt="ElectroShop" className="img-fluid rounded shadow-sm"
           style={{ maxHeight: "300px", width: "100%", objectFit: "cover" }}/>
        </div>
        <div className="col-md-6">
          <h4>Our Mission</h4>
          <p>
            At <strong>ElectroShop</strong>, we aim to provide the best online
            shopping experience for electronics. Quality products, fast
            delivery, and excellent customer service are our priorities.
          </p>

          <h4>Why Choose Us?</h4>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">Wide range of electronics</li>
            <li className="list-group-item">Trusted brands</li>
            <li className="list-group-item">Secure payment</li>
            <li className="list-group-item">24/7 Customer Support</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;