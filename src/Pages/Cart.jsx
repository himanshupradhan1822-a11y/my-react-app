
import { Link } from "react-router-dom";

function Cart({ cart, onUpdateQuantity, onRemove }) {
  // Calculate total price
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate total quantity
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="cart-page">

      {/* Page heading */}
      <div className="cart-page-header">
        <div>
          <h1>My Shopping Cart</h1>
          <p>
            Review your selected products before checkout.
          </p>
        </div>

        <span className="cart-page-count">
          {totalItems} items
        </span>
      </div>

      {cart.length === 0 ? (

        /* Empty cart */
        <div className="empty-cart-page">
          <div className="empty-cart-icon">🛒</div>

          <h2>Your cart is empty</h2>

          <p>
            You haven't added any products to your cart yet.
          </p>

          <Link
            to="/products"
            className="continue-shopping-btn"
          >
            Continue Shopping
          </Link>
        </div>

      ) : (

        /* Cart with products */
        <div className="cart-layout">

          <section className="cart-products">

            <div className="cart-list-heading">
              <h2>Cart Items</h2>
              <span>{totalItems} items</span>
            </div>

            {cart.map((item) => (
              <article
                className="cart-product"
                key={item.id}
              >

                <div className="cart-product-image">
                  <img
                    src={item.image}
                    alt={item.title}
                  />
                </div>

                <div className="cart-product-info">

                  <h3>{item.title}</h3>

                  <p className="cart-product-category">
                    {item.category}
                  </p>

                  <p className="cart-product-price">
                    ${item.price.toFixed(2)}
                  </p>

                  <div className="quantity-control">

                    <button
                      className="quantity-btn"
                      onClick={() =>
                        onUpdateQuantity(
                          item.id,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity === 1}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      className="quantity-btn"
                      onClick={() =>
                        onUpdateQuantity(
                          item.id,
                          item.quantity + 1
                        )
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                </div>

                <div className="cart-product-right">

                  <strong>
                    ${(item.price * item.quantity).toFixed(2)}
                  </strong>

                  <button
                    className="remove-cart-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </article>
            ))}

            <Link
              to="/products"
              className="back-to-products"
            >
              ← Continue Shopping
            </Link>

          </section>

          {/* Order summary */}
          <aside className="cart-summary-card">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() =>
                alert("Checkout functionality coming soon!")
              }
            >
              Proceed to Checkout
            </button>

            <p className="checkout-note">
              Taxes and final charges can be calculated at checkout.
            </p>

          </aside>

        </div>

      )}

    </div>
  );
}

export default Cart;
