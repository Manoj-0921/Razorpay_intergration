import { useState } from "react";
import Products from "./components/Products";
import productsData from "./components/data";
import PaymentSucess from "./components/PaymentSucess";
import Address from "./components/Address";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Products products={productsData} />} />
        <Route path="/paymentSuccess" element={<PaymentSucess />} />
        <Route path="/" element={<Address />} />
      </Routes>
    </Router>
  );
}

export default App;
