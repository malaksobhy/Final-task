import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-primary text-white text-center p-5 mt-1">
        <h1 className="display-4">Welcome to ElectroShop</h1>
        <p className="lead">Best place to buy electronics online</p>
        <Link to="/products" className="btn btn-warning btn-lg mt-3">
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section className="container mt-5">
        <h2 className="text-center mb-4">Featured Products</h2>

        <div className="row">

          <div className="col-md-4">
            <div className="card shadow-lg border-0 h-100">
              <img 
src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
className="card-img-top"
style={{height:"200px",objectFit:"cover"}}
/>
              <div className="card-body text-center">
                <h5 className="card-title">Laptop</h5>
                <p className="card-text">$1200</p>
                <Link to="/products" className="btn btn-primary">View Products</Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm">
              <img 
src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
className="card-img-top"
style={{height:"200px",objectFit:"cover"}}
/>
              <div className="card-body text-center">
                <h5 className="card-title">Smart Phone</h5>
                <p className="card-text">$800</p>
                <Link to="/products" className="btn btn-primary">View Products</Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm">
             <img 
src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
className="card-img-top"
style={{height:"200px",objectFit:"cover"}}
/>
              <div className="card-body text-center">
                <h5 className="card-title">Headphones</h5>
                <p className="card-text">$150</p>
                <Link to="/products" className="btn btn-primary">View Products</Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-light mt-5 p-5 text-center">
        <h2>Why Choose ElectroShop?</h2>

        <div className="row mt-4">

          <div className="col-md-4">
            <h5><i className="bi bi-truck fs-1 text-primary"></i> Fast Delivery</h5>
            <p>We deliver your products quickly and safely.</p>
          </div>

          <div className="col-md-4">
            <h5><i className="bi bi-shield-lock fs-1 text-primary"></i> Secure Shopping</h5>
            <p>Your payments and data are always protected.</p>
          </div>

          <div className="col-md-4">
            <h5><i className="bi bi-star fs-1 text-primary"></i> Quality Products</h5>
            <p>We provide only trusted brands and high quality items.</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;