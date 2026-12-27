
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <h3>{product.title}</h3>

        <p className="product-category">
          {product.category}
        </p>

        <p className="product-price">
          ${product.price}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
