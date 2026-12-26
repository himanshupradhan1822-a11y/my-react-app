import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div>
      <img
        src={product.image}
        alt={product.title}
        width="120"
      />

      <h2>{product.title}</h2>

      <p>Price: ${product.price}</p>

      <Link to={`/products/${product.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default ProductCard;