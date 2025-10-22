import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/product.css";
import { getProducts } from "../api/productApi";
import { checkout } from "../api/productApi";

import NoDataPage from "../components/nodata";
import { useToast } from "../context/ToastContext";

export default function Inventory() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  const [checkoutResult, setCheckoutResult] = useState(null);
  const { showToast } = useToast();
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });

  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.1;
  const discount = subtotal * 0.5;
  const total = subtotal + tax - discount;

  const handleCheckout = async () => {
    if (cart.length === 0) {
       showToast(`✘ Cart is Empty`, 400);
      return;
    }

    const items = cart.map((item) => ({
      id: item.id,
      quantity: item.qty,
    }));

    try {
      setLoadingCheckout(true);
      const res = await checkout(items);
      setCheckoutResult(res.data);
      setCart([]);
      showToast(` ✔ Checkout Successfull`, 200);
    } catch (error) {
      console.error("Checkout error:", error);
      showToast(`✘ Checkout failed. Try again.`, 400);
    } finally {
      setLoadingCheckout(false);
    }
  
  };

  return (
    <div className="dashboard-container">
      <Sidebar />

      {loading ? (
        <div className="product-grid">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="product-card skeleton">
              <div className="skeleton-img"></div>
              <div className="skeleton-text short"></div>
              <div className="skeleton-text"></div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <NoDataPage />
      ) : (
        <main className="inventory-content">
          <h1 className="page-title">Inventory</h1>

          <div className="inventory-layout">
            <div className="product-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <h3>{product.name}</h3>
                  <p className="price">${product.price}</p>
                  <button onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>

            <aside className="cart-section">
              <h2>Detail Items</h2>
              <div className="cart-items">
                {cart.length === 0 ? (
                  <p>No items in cart</p>
                ) : (
                  <ul>
                    {cart.map((item) => (
                      <li key={item.id} className="cart-item">
                        <div className="cart-item-info">
                          <span className="cart-item-name">
                            {item.name} (x{item.qty})
                          </span>
                          <span className="cart-item-price">
                            {(item.price * item.qty).toFixed(2)}
                          </span>
                        </div>
                        <button
                          className="remove-btn"
                          onClick={() => removeFromCart(item.id)}
                        >
                          ✖
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="cart-summar">
                <h3>Detail Payment</h3>
                <div className="summary-row">
                  <span>Sub total</span>
                  <span>{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax 10%</span>
                  <span>{tax.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Discount 50%</span>
                  <span className="discount">-{discount.toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total Payment</span>
                  <span>{total.toFixed(2)}</span>
                </div>
                <button
                  className="checkout-btn"
                  onClick={handleCheckout}
                  disabled={loadingCheckout}
                >
                  {loadingCheckout ? "Processing..." : "Checkout"}
                </button>
              </div>
            </aside>
          </div>
        </main>
      )}
    </div>
  );
}
