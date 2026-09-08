import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import Addpropage from "./Addpropage";
import Waste from "./waste";
import CookingPage from "./cooking";
function Family() {
  return (
    <div className="dashboard">
      <div className="mainview">
        <h1>Family</h1>
        <p>Family management section</p>
      </div>
    </div>
  );
}
function App() {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("fridgeProducts");
    return savedProducts ? JSON.parse(savedProducts) : [];
  });
  const [wasteProducts, setWasteProducts] = useState(() => {
    const savedWaste = localStorage.getItem("wasteProducts");
    return savedWaste ? JSON.parse(savedWaste) : [];
  });
  useEffect(() => {
    localStorage.setItem("fridgeProducts", JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem("wasteProducts", JSON.stringify(wasteProducts));
  }, [wasteProducts]);
  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    setProducts((previousProducts) => {
      const expiredProducts = previousProducts.filter((product) => {
        const expiry = new Date(product.date);
        expiry.setHours(0, 0, 0, 0);

        return expiry <= today;
      });

      if (expiredProducts.length > 0) {
        setWasteProducts((previousWaste) => {
          return [...previousWaste, ...expiredProducts];
        });
      }

      return previousProducts.filter((product) => {
        const expiry = new Date(product.date);
        expiry.setHours(0, 0, 0, 0);

        return expiry > today;
      });
    });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              products={products}
              setProducts={setProducts}
              wasteProducts={wasteProducts}
            />
          }
        />

        <Route
          path="/Addpropage"
          element={<Addpropage setProducts={setProducts} />}
        />

        <Route
          path="/waste"
          element={<Waste wasteProducts={wasteProducts} />}
        />

        <Route path="/cooking" element={<CookingPage />} />

        <Route path="/family" element={<Family />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
