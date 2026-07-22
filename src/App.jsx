import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import Deals from "./components/Deals";
import Products from "./components/Products";
import products from "./data/products";
import Footer from "./components/Footer";

function App() {
  const [selected, setSelected] = useState("all");

  const filteredProducts =
    selected === "all"
      ? products
      : products.filter((item) => item.category === selected);

  return (
    <div className="bg-[rgb(26,26,26)] min-h-screen">
      <Navbar />
      <Hero />
      <Collections />
      <Deals />

      <Products
        selected={selected}
        setSelected={setSelected}
        filteredProducts={filteredProducts}
      />

      <Footer />
    </div>
  );
}

export default App;
