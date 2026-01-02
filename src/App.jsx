import React, { useState, useEffect } from "react";
import ProductList from "./components/ProductList/ProductList";
import Cart from "./components/Cart/Cart";
import CartSummary from "./components/Cart/CartSummary";
import Wishlist from "./components/Wishlist/Wishlist";
import Notification from "./components/Notification/Notification";
import "./App.css";

const App = () => {
  // const [cart, setCart] = useState([]);
  // const [wishlist, setWishlist] = useState([]);
  const [notification, setNotification] = useState(null);
  // const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(null);

  // Initial products data
  const initialProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
      description: "Noise-cancelling wireless headphones",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
      description: "Fitness and health tracking smartwatch",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: 799,
      image:
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300&h=300&fit=crop",
      description: "Portable waterproof bluetooth speaker",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop",
      description: "RGB gaming mouse with programmable buttons",
    },
    {
      id: 5,
      name: "Laptop Stand",
      price: 1349,
      image:
        "https://rukminim3.flixcart.com/image/388/494/xif0q/laptop-stand/c/y/b/378-7-laptop-stand-rotatable-adjustable-height-cooling-holder-original-imahbaypjknfhe3c.jpeg?q=60&crop=false",
      description: "Adjustable aluminum laptop stand",
    },
  ];

  const [products] = useState(initialProducts);
  // Load cart and wishlist from localStorage on initial render
  // Initialize state directly from localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("shoppingCart");
    try {
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Error loading cart from localStorage", error);
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    try {
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      console.error("Error loading wishlist from localStorage:", error);
      return [];
    }
  });

  // Only use useEffect for saving to localStorage
  useEffect(() => {
    localStorage.setItem("shoppingCart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
  // Add product to cart
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.id === product.id
      );
      if (existingItemIndex >= 0) {
        // Update quantity if product already in cart
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + quantity,
        };
        return updatedCart;
      } else {
        // Add new item to cart
        return [...prevCart, { ...product, quantity }];
      }
    });
    showNotification(`${product.name} added to cart!`);
  };
  // Remove item from cart
  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const removedProduct = prevCart.find((item) => item.id === productId);
      showNotification(`${removedProduct.name} removed from cart`);
      return prevCart.filter((item) => item.id !== productId);
    });
  };
  // Update item quantity in cart
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };
  // Clear entire cart
  const clearCart = () => {
    if (cart.length > 0) {
      showNotification("Cart cleared!");
      setCart([]);
    }
  };
  // Toggle wishlist item
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isInWishlist = prevWishlist.some((item) => item.id === product.id);

      if (isInWishlist) {
        showNotification(`${product.name} removed from wishlist`);
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        showNotification(`${product.name} added to wishlist`);
        return [...prevWishlist, product];
      }
    });
  };
  // Apply discount code
  const applyDiscount = (code) => {
    const validCodes = {
      SAVE10: { type: "percentage", value: 10 },
      FREESHIP: { type: "freeShipping", value: true },
    };

    if (validCodes[code]) {
      setDiscountApplied(validCodes[code]);
      showNotification(`Discount code "${code}" applied!`);
    } else {
      setDiscountApplied(null);
      showNotification("Invalid discount code", "error");
    }
  };
  // Show notification
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };
  // Calculate cart totals
  const calculateCartTotals = () => {
    const subtotal = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    const tax = subtotal * 0.1; // 10% tax
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    let discountAmount = 0;
    let shipping = totalItems > 0 ? 5.99 : 0; // Base shipping

    if (discountApplied) {
      if (discountApplied.type === "percentage") {
        discountAmount = subtotal * (discountApplied.value / 100);
      } else if (discountApplied.type === "freeShipping") {
        shipping = 0;
      }
    }

    const grandTotal = subtotal + tax + shipping - discountAmount;

    return {
      subtotal,
      tax,
      shipping,
      discountAmount,
      grandTotal,
      totalItems,
    };
  };
  const totals = calculateCartTotals();
  return (
    <div className="app">
      <header className="app-header">
        <h1>🛒 Shopping Cart</h1>
        <div className="cart-info">
          <span className="cart-count">Cart: {totals.totalItems} items</span>
          <span className="wishlist-count">
            Wishlist: {wishlist.length} items
          </span>
        </div>
      </header>
      <div className="app-container">
        <main className="main-content">
          <ProductList
            products={products}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            wishlist={wishlist}
          />
          <div className="cart-section">
            <Cart
              cart={cart}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeFromCart}
              onClearCart={clearCart}
            />
            <CartSummary
              totals={totals}
              discountApplied={discountApplied}
              onApplyDiscount={applyDiscount}
            />
          </div>
        </main>
        <aside className="sidebar">
          <Wishlist
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
          />
        </aside>
      </div>
      {notification && (
        <Notification message={notification.message} type={notification.type} />
      )}
    </div>
  );
};

export default App;
