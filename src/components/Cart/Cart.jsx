import React from "react";
import CartItem from "./CartItem";
import Button from "../UI/Button";
import "./Cart.css";

const Cart = ({ cart, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  if (cart.length === 0) {
    return (
      <div className="cart empty-cart">
        <h2>🛒 Your Cart</h2>
        <p className="empty-message">Your cart is empty</p>
        <p className="empty-submessage">Add some products to get started!</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>🛒 Your Cart ({cart.length} items)</h2>
        <Button onClick={onClearCart} variant="danger" size="small">
          Clear Cart
        </Button>
      </div>

      <div className="cart-items">
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveItem}
          />
        ))}
      </div>
    </div>
  );
};

export default Cart;
