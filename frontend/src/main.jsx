import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./global.css";
import LandingPage from "./pages/LandingPage";
import MenuPage from "./pages/MenuPage";
import Front from "./pages/front";
import Restaurant from "./pages/Restaurant";
import Login from "./pages/Login"; 
import { CartProvider } from "./context/CartContext";
import Contact from "./pages/ContactPage"; 
import Dashboard from "./pages/Dashboard";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Front />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/contact" element={<Contact />} /> 
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </React.StrictMode>
);
