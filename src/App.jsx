/*import Product from "./Product";
import './App.css';

function App() {
  const products = [
    { id: 1, name: "iPhone", price: 79999, Brand: "Apple", category: "Smartphones" },
    { id: 2, name: "MacBook", price: 99999 , Brand: "Apple", category: "Laptops" },
    { id: 3, name: "Headphones", price: 4999 , Brand: "Sony", category: "Electronics"},
    { id: 4, name: "Samsung Galaxy", price: 69999 , Brand: "Samsung", category: "Smartphones"}
  ];

  return (
    <div><h1>Product List</h1>
    
    <div className="product-grid">
    
      {products.map((product) => (
        <Product
          key={product.id}
          name={product.name}
          price={product.price}
          Brand={product.Brand}
          category={product.category}   
        />
      ))}
    </div>
    </div>
  );
}

export default App; */


/*import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => {
        if (!response.ok) {
          throw new Error("Something went wrong!");
        }

        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>My Shopping Store</h1>

      {products.map(product => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>Price: ${product.price}</p>
          <p>{product.description}</p>
          <img
            src={product.image}
            alt={product.title}
            width="100"
          />
        </div>
      ))}
    </div>
  );
}
export default App;
*/
/* 
      import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getProducts() {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Something went wrong!");
      }

      const data = await response.json();

      setProducts(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>My Shopping Store</h1>

      {products.map(product => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>Price: ${product.price}</p>
          <p>{product.description}</p>

          <img
            src={product.image}
            alt={product.title}
            width="100"
          />
        </div>
      ))}
    </div>
  );
}

export default App;*/
/*import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Products from "./Pages/Products";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;*/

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
function App() {
  return (
    
    <BrowserRouter>

      <nav>
        <Link to="/">Home</Link>{" | "}
        <Link to="/products">Products</Link>{" | "}
        <Link to="/about">About</Link>{" | "}
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products/:id" element={<ProductDetails />} />
       <Route  path="/products/:id" element={<ProductDetails />}
/> 
      </Routes>

    </BrowserRouter>
  );
}

export default App;