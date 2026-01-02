import React, { useState } from "react";
import Button from "../UI/Button";
import "./ProductList.css";

const ProductItem = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
}) => {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1 && value <= 5) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
  };

  return (
    <div className="product-item">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <button
          className={`wishlist-btn ${isInWishlist ? "active" : ""}`}
          onClick={() => onToggleWishlist(product)}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isInWishlist ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <p className="product-price">₹{product.price.toFixed(2)}</p>

        <div className="product-actions">
          <div className="quantity-selector">
            <label htmlFor={`quantity-${product.id}`}>Quantity:</label>
            <select
              id={`quantity-${product.id}`}
              value={quantity}
              onChange={handleQuantityChange}
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          <Button
            onClick={handleAddToCart}
            variant="primary"
            className="add-to-cart-btn"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
