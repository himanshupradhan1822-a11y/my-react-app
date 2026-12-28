
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function Products({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 4;

  // Fetch products from API
  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to load products.");
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  // Search, filter and sort products
  const filteredProducts = [...products]
    .filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "All" || product.category === category
    )
    .sort((a, b) => {
      if (sort === "low-high") {
        return a.price - b.price;
      }

      if (sort === "high-low") {
        return b.price - a.price;
      }

      return 0;
    });

  // Pagination
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const indexOfLastProduct =
    currentPage * productsPerPage;

  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // Loading state
  if (loading) {
    return (
      <h2 className="loading-message">
        Loading products...
      </h2>
    );
  }

  // Error state
  if (error) {
    return (
      <h2 className="error-message">
        {error}
      </h2>
    );
  }

  return (
    <div className="products-page">

      {/* Page heading */}
      <div className="products-heading">
        <div>
          <h1>Our Products</h1>
          <p>Find your favourite products.</p>
        </div>

        <span className="product-count">
          {filteredProducts.length} products
        </span>
      </div>

      {/* Search and sorting */}
      <section className="store-controls">

        <input
          className="search-input"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="sort-select"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="default">Default Sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>

      </section>

      {/* Category filters */}
      <div className="category-filters">

        {[
          "All",
          "men's clothing",
          "women's clothing",
          "electronics",
          "jewelery"
        ].map((item) => (
          <button
            key={item}
            className={
              category === item ? "active-category" : ""
            }
            onClick={() => {
              setCategory(item);
              setCurrentPage(1);
            }}
          >
            {item === "All"
              ? "All"
              : item === "jewelery"
              ? "Jewelry"
              : item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}

      </div>

      {/* Product cards */}
      <div className="product-grid">

        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <p className="no-products">
            No products found!
          </p>
        )}

      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">

          <button
            onClick={() =>
              setCurrentPage((page) => page - 1)
            }
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((page) => page + 1)
            }
            disabled={currentPage === totalPages}
          >
            Next
          </button>

        </div>
      )}

    </div>
  );
}

export default Products;
