import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiX } from "react-icons/fi";
import "./Cart.css";
import { toast } from "react-toastify";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("carts");

    if (!savedCart || savedCart === "undefined") {
      setCartItems([]);
      return;
    }

    try {
      const parsedCart = JSON.parse(savedCart);
      setCartItems(Array.isArray(parsedCart) ? parsedCart : []);
    } catch (error) {
      setCartItems([]);
      localStorage.removeItem("carts");
    }
  }, []);

  const updateLocalStorage = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("carts", JSON.stringify(updatedCart));
  };

  const handleRemoveItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    updateLocalStorage(updatedCart);
  };

  const handleQuantityChange = (id, value) => {
    const quantity = Number(value);

    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity } : item,
    );

    updateLocalStorage(updatedCart);
  };

  const handleCheckout = () => {
    updateLocalStorage([]);
    toast.success("Order placed successfully!");
  };

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (acc, item) => acc + Number(item.price) * Number(item.quantity),
      0,
    );
  }, [cartItems]);

  return (
    <section className="cart-page">
      <div className="cart-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <p>Cart</p>
      </div>

      {cartItems.length === 0  ? (
        <div className="cart-empty">
          <h2>No products in cart</h2>
          <Link to="/" className="return-shop-btn">
            Return To Shop
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-table-header">
            <p>Product</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Subtotal</p>
          </div>

          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-row" key={item.id}>
                <div className="cart-product">
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => handleRemoveItem(item.id)}
                  >
                    <FiX />
                  </button>

                  <img src={item.image} alt={item.title} />
                  <h3>{item.title}</h3>
                </div>

                <div className="cart-price">
                  ${Number(item.price).toFixed(2)}
                </div>

                <div className="cart-quantity">
                  <select
                    value={item.quantity}
                    onChange={(e) =>
                      handleQuantityChange(item.id, e.target.value)
                    }
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {String(num).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="cart-subtotal">
                  ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <Link to="/" className="return-shop-btn">
              Return To Shop
            </Link>

            <button type="button" className="update-cart-btn">
              Update Cart
            </button>
          </div>

          <div className="cart-bottom">
            <div className="cart-coupon">
              <input type="text" placeholder="Coupon Code" />
              <button type="button">Apply Coupon</button>
            </div>

            <div className="cart-total-box">
              <h2>Cart Total</h2>

              <div className="cart-total-row">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="cart-total-row">
                <span>Shipping:</span>
                <span>Free</span>
              </div>

              <div className="cart-total-row total-row">
                <span>Total:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <button
                type="button"
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceeds to checkout
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
