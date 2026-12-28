
import { useState } from "react";
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./Pages/Home";
import Products from "./Pages/Products";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";

function App() {
  // Shared cart state
  const [cart, setCart] = useState([]);

  // Add a product or increase its quantity
  function addToCart(product) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        { ...product, quantity: 1 }
      ];
    });
  }

  // Increase or decrease quantity
  function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  // Remove a product
  function removeFromCart(productId) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== productId)
    );
  }

  // Total number of individual items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <div className="app">

        {/* Main navigation */}
        <header className="site-header">
          <nav className="navbar">

            <Link to="/" className="nav-logo">
              MyStore
            </Link>

            <div className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/products">Products</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </div>

            {/* Separate cart button at the right corner */}
            <Link to="/cart" className="cart-nav-button">
              <span className="cart-nav-icon">🛒</span>
              <span>My Cart</span>
              <span className="cart-count">{cartCount}</span>
            </Link>

          </nav>
        </header>

        {/* Page content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/products"
              element={<Products onAddToCart={addToCart} />}
            />

            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              }
            />

            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            <Route
              path="/products/:id"
              element={<ProductDetails />}
            />
            <Route
  path="/products/:id"
  element={<ProductDetails onAddToCart={addToCart} />}
/>
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
