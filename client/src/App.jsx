import React, { useState, useEffect } from "react";
import clothesData from "./components/data/clothes.json";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import ClothesList from "./components/ClothesList";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import QuickViewModal from "./components/QuickViewModal";
import CartDrawer from "./components/CartDrawer";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    type: "",
    brand: "",
    fabric: "",
    color: "",
    maxPrice: "",
  });

  const [data, setData] = useState(clothesData);
  const [filteredData, setFilteredData] = useState(clothesData);

  const [cart, setCart] = useState([]);
  const [quickItem, setQuickItem] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    let d = data;

    if (searchTerm)
      d = d.filter((i) =>
        (i.name + " " + i.brand)
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );

    if (filters.type) d = d.filter((i) => i.type === filters.type);
    if (filters.brand) d = d.filter((i) => i.brand === filters.brand);
    if (filters.fabric) d = d.filter((i) => i.fabric === filters.fabric);
    if (filters.color) d = d.filter((i) => i.color === filters.color);

    if (filters.maxPrice)
      d = d.filter((i) => i.price <= Number(filters.maxPrice));

    setFilteredData(d);
  }, [searchTerm, filters, data]);

  const addToCart = (item) => setCart((prev) => [...prev, item]);

  const removeFromCart = (index) =>
    setCart((prev) => prev.filter((_, i) => i !== index));

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Navbar cartCount={cart.length} onOpenCart={() => setCartOpen(true)} />

      <HeroSection
        onShopClick={() => window.scrollTo({ top: 700, behavior: "smooth" })}
      />

      <main className="container mx-auto px-6 py-12">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <FilterBar filters={filters} setFilters={setFilters} />

        <ClothesList
          data={filteredData}
          addToCart={(item) => {
            addToCart(item);
            setCartOpen(true);
          }}
          openQuickView={(it) => setQuickItem(it)}
        />
      </main>

      <QuickViewModal item={quickItem} closeModal={() => setQuickItem(null)} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        removeItem={removeFromCart}
      />

      <footer className="bg-white bold mt-12 py-8">
        <div className="text-center text-gray-600">
          © {new Date().getFullYear()} FYP FashionHive AI — Made by Attiya
          Maqsood
        </div>
      </footer>
    </div>
  );
};

export default App;
