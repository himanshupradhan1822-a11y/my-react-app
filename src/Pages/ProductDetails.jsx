
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found!");
        }

        const data = await response.json();
        setProducts(data);

      } catch (error) {
        setError(error.message);
        console.log(error);

      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [id]);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>{products.title}</h1>

      <p>Price: ${products.price}</p>

      <p>{products.description}</p>

      <img
        src={products.image}
        alt={products.title}
        width="100"
      />
    </div>
  );
}

export default ProductDetails;
