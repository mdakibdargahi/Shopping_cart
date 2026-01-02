import React from "react";
import Button from "../UI/Button";
import "./Cart.css";

const CartItem = ({ item, onUpdateQuantity, onRemoveItem }) => {
  const totalPrice = (item.price * item.quantity).toFixed(2);

  const handleQuantityChange = (change) => {
    const newQuantity = item.quantity + change;
    onUpdateQuantity(item.id, newQuantity);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p className="item-description">{item.description}</p>
        <p className="item-price">₹{item.price.toFixed(2)} each</p>
      </div>

      <div className="cart-item-quantity">
        <div className="quantity-controls">
          <Button
            onClick={() => handleQuantityChange(-1)}
            variant="secondary"
            size="small"
            disabled={item.quantity <= 1}
          >
            -
          </Button>

          <span className="quantity-display">{item.quantity}</span>

          <Button
            onClick={() => handleQuantityChange(1)}
            variant="secondary"
            size="small"
            disabled={item.quantity >= 5}
          >
            +
          </Button>
        </div>

        <button
          className="remove-btn"
          onClick={() => onRemoveItem(item.id)}
          aria-label="Remove item"
        >
          🗑️
        </button>
      </div>

      <div className="cart-item-total">
        <span className="total-label">Total:</span>
        <span className="total-amount">₹{totalPrice}</span>
      </div>
    </div>
  );
};

export default CartItem;
