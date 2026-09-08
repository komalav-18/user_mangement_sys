import { useState } from "react";
import Button from "./Button";
import CardsList from "./CardList";
import Sidebar from "./Sidebar";
import WasteGraph from "./waste";
function Dashboard({
  products,
  setProducts,
  wasteProducts,
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredProducts = selectedCategory === "All" ? products: products.filter(
          (product) => product.type === selectedCategory);
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="mainview">
        <Button
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          products={products}/>
        <CardsList
          products={filteredProducts}
          setProducts={setProducts}/>
      </div>
    </div>
  );
}
export default Dashboard;