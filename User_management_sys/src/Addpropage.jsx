import Sidebar from "./Sidebar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Addproduct({ setProducts }) {
  const [name, setProductName] = useState("");
  const [date, setProductDate] = useState("");
  const [quantity, setProductQn] = useState("");
  const [type, setType] = useState("");
  const navigate = useNavigate();
  const productCategoryMap = {
    milk: "Dairy",
    cheese: "Dairy",
    curd: "Dairy",
    yogurt: "Dairy",
    butter: "Dairy",
    paneer: "Dairy",
    cream: "Dairy",
    apple: "Plant Produce",
    banana: "Plant Produce",
    orange: "Plant Produce",
    mango: "Plant Produce",
    grapes: "Plant Produce",
    tomato: "Plant Produce",
    potato: "Plant Produce",
    carrot: "Plant Produce",
    onion: "Plant Produce",
    cucumber: "Plant Produce",
    spinach: "Plant Produce",
    chicken: "Meat",
    mutton: "Meat",
    fish: "Meat",
    beef: "Meat",
    pork: "Meat",
    turkey: "Meat",
    chips: "Snacks",
    biscuit: "Snacks",
    biscuits: "Snacks",
    cookies: "Snacks",
    popcorn: "Snacks",
    nuts: "Snacks",
    chocolate: "Junk",
    burger: "Junk",
    pizza: "Junk",
    noodles: "Junk",
    cake: "Junk",
    candy: "Junk",
  };
  function getCorrectCategory(productName, selectedType) {
    const cleanName = productName.trim().toLowerCase();
    if (productCategoryMap[cleanName]) {
      return productCategoryMap[cleanName];
    }
    return selectedType;
  }
  function handleAddProduct(event) {
    event.preventDefault();
    if (!name.trim()) {
      alert("Please enter the product name.");
      return;
    }
    if (!date) {
      alert("Please select an expiry date.");
      return;
    }
    if (!quantity || Number(quantity) < 1) {
      alert("Quantity must be at least 1.");
      return;
    }
    if (!type) {
      alert("Please select a product type.");
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(date);
    expiry.setHours(0, 0, 0, 0);
    if (expiry >= today) {
      alert("Expiry date must be greater than today's date.");
      return;
    }
    const correctCategory = getCorrectCategory(name, type);
    if (correctCategory !== type) {
      alert(
        `${name} belongs to "${correctCategory}". It will be added under ${correctCategory}.`,
      );
    }
    const newQuantity = Number(quantity);
    setProducts((previousProducts) => {
      const existingProduct = previousProducts.find(
        (product) =>
          product.name.toLowerCase() === name.trim().toLowerCase() &&
          product.date === date,
      );
      if (existingProduct) {
        return previousProducts.map((product) =>
          product.id === existingProduct.id
            ? {
                ...product,
                quantity: Number(product.quantity) + newQuantity,
              }
            : product,
        );
      }
      const newProduct = {
        id: Date.now(),
        name: name.trim(),
        date: date,
        quantity: newQuantity,
        type: correctCategory,
      };
      return [...previousProducts, newProduct];
    });
    alert("Product added successfully!");
    setProductName("");
    setProductDate("");
    setProductQn("");
    setType("");
    navigate("/");
  }
  return (
    <div className="addprodu" id="addprod">
      <h1>ADD PRODUCT</h1>
      <form className="form" onSubmit={handleAddProduct}>
        <label>Product Name</label>
        <input
          type="text"
          id="prodname"
          value={name}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Enter Product Name"
          required
        />
        <label>Expiry Date</label>
        <input
          type="date"
          id="exdate"
          value={date}
          onChange={(e) => setProductDate(e.target.value)}
          required
        />
        <label>Quantity</label>
        <input
          type="number"
          id="quantity"
          value={quantity}
          onChange={(e) => setProductQn(e.target.value)}
          required
          min="1"
          placeholder="Enter Quantity"
        />
        <label>Product Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)} required>
          <option value="">Select Type</option>
          <option value="Dairy">Dairy</option>
          <option value="Plant Produce">Plant Produce</option>
          <option value="Meat">Meat</option>
          <option value="Snacks">Snacks</option>
          <option value="Junk">Junk</option>
        </select>
        <button type="submit" id="addprodubtn">
          Add Product
        </button>
      </form>
    </div>
  );
}

function Addpropage({ setProducts }) {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="mainview">
        <Addproduct setProducts={setProducts} />
      </div>
    </div>
  );
}

export default Addpropage;
