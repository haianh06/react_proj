import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Link } from 'react-router-dom';
import './CartItem.css';

function CartItem() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.cost * item.quantity, 0).toFixed(2);
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is currently empty.</p>
          <Link to="/products" className="continue-shopping-btn">Continue Shopping</Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.name} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">${item.cost}</p>
                </div>
                <div className="cart-item-quantity">
                  <button onClick={() => handleDecrement(item)} className="qty-btn">-</button>
                  <span className="qty-value">{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)} className="qty-btn">+</button>
                </div>
                <div className="cart-item-total">
                  <p>Total: ${(item.cost * item.quantity).toFixed(2)}</p>
                </div>
                <button onClick={() => handleRemove(item)} className="remove-btn">Delete</button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Cart Summary</h3>
            <p className="total-amount">Total Amount: ${calculateTotalAmount()}</p>
            <button className="checkout-btn" onClick={() => alert('Coming Soon')}>Checkout</button>
            <Link to="/products" className="continue-shopping-btn">Continue Shopping</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
