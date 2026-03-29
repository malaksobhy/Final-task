// src/pages/Products.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductData from "./ProductData";
import './Products.css';
import LikeButton from "../Components/LikeButton"
function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(ProductData);
  }, []);

  return (
    <div className='container-fluid products-grid'>
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.name} className="product-image" />
          <h3 className='product-name'>{product.name}</h3>
          <h2 className='product-price'>${product.price}</h2>
          <p className='product-description'>{product.description}</p>
          <h5 className='product-category'>{product.category}</h5>
          <h5 className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </h5>

          <div className="d-flex justify-content-center gap-2 mt-2">
            <Link to={`/products/${product.id}`}>
              <button className="btn btn-outline-primary">
                <i className="bi bi-eye"></i> View Details
              </button>
            </Link>
              <LikeButton />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products;