import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Products from "./Pages/Products"; 
import Contact from "./pages/Contact";
import About from "./pages/About";
import ProductDetails from './Pages/ProductDetails';
import Cart from './Pages/Cart'
import Checkout from "./Pages/Checkout";
function App() {
  const [cartItems, setCartItems] = useState([]);
  return (
    <div className="container-fluid">
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails Cart={cartItems} SetCart={setCartItems} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart Cart={cartItems} SetCart={setCartItems} />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer />
    </div>

  );
}

export default App;