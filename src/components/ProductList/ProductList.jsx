import React from "react";
import ProductItem from "./ProductItem";
import "./ProductList.css";

const ProductList = ({ products, onAddToCart, onToggleWishlist, wishlist }) => {
  return (
    <section className="product-list">
      <h2>Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isInWishlist={wishlist.some((item) => item.id === product.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
