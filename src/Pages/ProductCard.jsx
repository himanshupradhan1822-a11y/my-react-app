
import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.title}
        />
      </div>

      <div className="product-info">

        <h3>{product.title}</h3>

        <p className="product-category">
          {product.category}
        </p>

        <p className="product-price">
          ${product.price.toFixed(2)}
        </p>

        <div className="product-actions">

          <button
            className="add-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>

          <Link
            to={`/products/${product.id}`}
            className="view-details-btn"
          >
            View Details
          </Link>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;
