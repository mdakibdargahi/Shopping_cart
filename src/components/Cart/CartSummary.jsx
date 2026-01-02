import React, { useState } from "react";
import Button from "../UI/Button";
import "./CartSummary.css";

const CartSummary = ({ totals, discountApplied, onApplyDiscount }) => {
  const [discountInput, setDiscountInput] = useState("");
  const [showDiscountInput, setShowDiscountInput] = useState(false);

  const handleApplyDiscount = () => {
    if (discountInput.trim()) {
      onApplyDiscount(discountInput.toUpperCase());
      setDiscountInput("");
      setShowDiscountInput(false);
    }
  };

  return (
    <div className="cart-summary">
      <h2>Order Summary</h2>

      <div className="summary-details">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹{totals.subtotal.toFixed(2)}</span>
        </div>

        <div className="summary-row">
          <span>Tax (10%)</span>
          <span>₹{totals.tax.toFixed(2)}</span>
        </div>

        <div className="summary-row">
          <span>Shipping</span>
          <span className={totals.shipping === 0 ? "free-shipping" : ""}>
            {totals.shipping === 0 ? "FREE" : `₹${totals.shipping.toFixed(2)}`}
          </span>
        </div>

        {discountApplied && (
          <div className="summary-row discount">
            <span>
              Discount{" "}
              {discountApplied.type === "percentage"
                ? `(${discountApplied.value}% off)`
                : "(Free Shipping)"}
            </span>
            <span className="discount-amount">
              -₹
              {discountApplied.type === "percentage"
                ? totals.discountAmount.toFixed(2)
                : "0.00"}
            </span>
          </div>
        )}

        <div className="summary-divider"></div>

        <div className="summary-row total">
          <span>Grand Total</span>
          <span className="grand-total">₹{totals.grandTotal.toFixed(2)}</span>
        </div>
      </div>

      <div className="discount-section">
        {showDiscountInput ? (
          <div className="discount-input-group">
            <input
              type="text"
              value={discountInput}
              onChange={(e) => setDiscountInput(e.target.value)}
              placeholder="Enter discount code"
              className="discount-input"
            />
            <div className="discount-buttons">
              <Button
                onClick={handleApplyDiscount}
                size="small"
                disabled={!discountInput.trim()}
              >
                Apply
              </Button>
              <Button
                onClick={() => setShowDiscountInput(false)}
                variant="secondary"
                size="small"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            onClick={() => setShowDiscountInput(true)}
            variant="outline"
            size="small"
            className="apply-discount-btn"
          >
            Apply Discount Code
          </Button>
        )}

        <div className="discount-codes">
          <p className="discount-hint">
            Try codes: <strong>SAVE10</strong> (10% off) or{" "}
            <strong>FREESHIP</strong> (free shipping)
          </p>
        </div>
      </div>

      <Button
        variant="primary"
        size="large"
        className="checkout-btn"
        disabled={totals.totalItems === 0}
      >
        Proceed to Checkout
      </Button>
    </div>
  );
};

export default CartSummary;
