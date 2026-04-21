import React, { useState } from "react";
import Navbar from "./components/Navbar";
import productsData from "./components/data/products";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import FilterSort from "./components/FilterSort";
import Cart from "./components/Cart";

function App() {
  const [products] = useState(productsData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [cart, setCart] = useState([]);

  <Navbar cartCount={cart.reduce((total, item)=>total+item.count, 0)} />

  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, count: item.count + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, count: 1 }]);
    }
  };

  const filteredProducts = products
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => category === "All" ? true : p.category === category)
    .sort((a, b) => {
      if (sort === "price") return a.price - b.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        🛍 Product Store
      </h1>

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
        <SearchBar setSearch={setSearch} />
        <FilterSort setCategory={setCategory} setSort={setSort} />
      </div>

      <ProductList products={filteredProducts} addToCart={addToCart} />

      <Cart cart={cart} />
    </div>
  );
}
export default App;
