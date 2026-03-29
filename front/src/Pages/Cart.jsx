import React from "react";
import {useNavigate} from 'react-router-dom';

function Cart({ Cart, SetCart }) {
  const navigate=useNavigate();
  const removeitem = (id) => {
    SetCart(prev => prev.filter(item => item.id !== id));
  };
  const increaseQty = (id) => {
    SetCart(prev => prev.map(item =>item.id === id ?
      { ...item, quantity: item.quantity + 1 } : item)
    );
  };
  const decreaseQty = (id) => {
    SetCart(prev => prev.map(item =>item.id === id ?
      { ...item, quantity: item.quantity - 1 } : item)
      .filter(item => item.quantity > 0)
    )
  };
  const total = Cart.reduce((sum, item) => sum + item.price * item.quantity,0);
  return (
  <div className="container mt-5">
    <h2 className="mb-4 text-center">Shopping Cart</h2>
    {Cart.length === 0 ? (
      <div className="alert alert-info text-center">
        Your cart is empty
      </div>) :
      (<table className="table table-bordered table-striped text-center">
        <thead className="table-dark">
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {Cart.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>
                <button className="btn btn-sm btn-danger me-2" onClick={() => decreaseQty(item.id)}>-</button>
                {item.quantity}
                <button className="btn btn-sm btn-success ms-2" onClick={() => increaseQty(item.id)}>+</button>
              </td>
              <td>${item.price * item.quantity}</td>
              <td>
                <button className="btn btn-sm btn-outline-danger" onClick={() => removeitem(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
     </table>
    )}
    <div className="text-end mt-4">
      <h4>Total: ${total}</h4>
      <button className="btn btn-success mt-3" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
    </div>
</div>

);

}

export default Cart;