import React, { useEffect, useState } from 'react'
import {useParams} from 'react-router-dom'
import axios from 'axios'
import './ProductDetails.css'
import { useNavigate } from 'react-router-dom';
function ProductDetails({Cart,SetCart}) {
    const {id}=useParams()
    const [product,setproduct]=useState(null);
    const navigate = useNavigate();
    useEffect( () => {
        axios.get(`http://127.0.0.1:8000/api/products/${id}`)
       .then(res => setproduct(res.data))
       .catch(err => console.error(err));
  }, [id]); // هنا مكان المصفوفة الصحيح
    if(!product){
        return <h2>Loading....</h2>
    }
    const addtocart = () => {
  SetCart(prev => {
    const exist = prev.find(item => item.id === product.id);
    if (exist) {
      return prev.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
    return [...prev, { ...product, quantity: 1 }];
  });

  // 🚀 هنا نعرض Alert بدل ما نروح Cart
  alert("Product added to cart!");
};

  return (
    <div className="product-details-container">
        <div className="product-image">
            <img src={product.image} alt={product.name} />
        </div>
        <div className="product-info">
            <h1>{product.name}</h1>
            <p className="price">${product.price}</p>
            <p className="description">{product.description}</p>
            <button className="add-to-cart-btn"onClick={addtocart}><i className="bi bi-cart-plus"></i> Add To Cart</button>
        </div>
    </div>
  )
}

export default ProductDetails
