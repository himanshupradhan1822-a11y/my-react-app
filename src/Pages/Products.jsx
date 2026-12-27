
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 4;

  // Fetch products
  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        const data = await response.json();
        setProducts(data);

      } catch (error) {
        console.log(error);

      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  // Step 1: Search, filter and sort
  const filteredProducts = [...products]
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "All" || product.category === category
    )
    .sort((a, b) => {
      if (sort === "low-high") return a.price - b.price;
      if (sort === "high-low") return b.price - a.price;
      return 0;
    });

  // Step 2: Calculate pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  // Step 3: Get products for current page
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  return (
    <div>
      <h1>My Shopping Store</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* Category filters */}
      <div>
        <button onClick={() => {
          setCategory("All");
          setCurrentPage(1);
        }}>
          All
        </button>

        <button onClick={() => {
          setCategory("men's clothing");
          setCurrentPage(1);
        }}>
          Men's Clothing
        </button>

        <button onClick={() => {
          setCategory("women's clothing");
          setCurrentPage(1);
        }}>
          Women's Clothing
        </button>

        <button onClick={() => {
          setCategory("electronics");
          setCurrentPage(1);
        }}>
          Electronics
        </button>

        <button onClick={() => {
          setCategory("jewelery");
          setCurrentPage(1);
        }}>
          Jewelry
        </button>
      </div>

      {/* Sorting */}
      <select
        value={sort}
        onChange={(e) => {
          setSort(e.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="default">Default</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
      </select>

      {/* Product cards */}
      {currentProducts.length > 0 ? (
        currentProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))
      ) : (
        <p>No products found!</p>
      )}

      {/* Pagination buttons */}
      <div>
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span> Page {currentPage} </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={
            currentPage * productsPerPage >= filteredProducts.length
          }
        >
          Next
        </button>
      </div>

    </div>
  );
}

export default Products;
