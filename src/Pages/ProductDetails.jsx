
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProduct() {
      try {
        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found!");
        }

        const data = await response.json();
        setProduct(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  if (loading) return <h2>Loading product...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div>
        <h1>{product.title}</h1>
        <p>{product.category}</p>
        <h2>${product.price}</h2>
        <p>{product.description}</p>
        <p>⭐ {product.rating?.rate} / 5</p>
      </div>
    </div>
  );
}

export default ProductDetails;
