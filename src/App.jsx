import React from "react";
import Header from "./components/header/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import NotFound from "./components/NotFound";

function App() {
  return (
    <div>
      <ToastContainer />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
         <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound/>}/>
      </Routes>
    </div>
  );
}

export default App;
