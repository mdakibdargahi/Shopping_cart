import React from "react";
import Button from "../UI/Button";
import "./Wishlist.css";

const Wishlist = ({ wishlist, onToggleWishlist, onAddToCart }) => {
  if (wishlist.length === 0) {
    return (
      <div className="wishlist empty-wishlist">
        <h2>❤️ Wishlist</h2>
        <p>Your wishlist is empty</p>
        <p className="hint">
          Click the heart icon on products to add them here!
        </p>
      </div>
    );
  }

  return (
    <div className="wishlist">
      <h2>❤️ Wishlist ({wishlist.length})</h2>

      <div className="wishlist-items">
        {wishlist.map((product) => (
          <div key={product.id} className="wishlist-item">
            <img
              src={product.image}
              alt={product.name}
              className="wishlist-item-image"
            />

            <div className="wishlist-item-info">
              <h4>{product.name}</h4>
              <p className="wishlist-item-price">${product.price.toFixed(2)}</p>
            </div>

            <div className="wishlist-item-actions">
              <Button
                onClick={() => onAddToCart(product, 1)}
                variant="primary"
                size="small"
              >
                Add to Cart
              </Button>

              <button
                className="remove-wishlist-btn"
                onClick={() => onToggleWishlist(product)}
                aria-label="Remove from wishlist"
              >
                ❌
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
