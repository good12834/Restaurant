// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Home from './pages/Home';
import Menu from './components/Menu';
import About from './components/About';
import Reviews from './components/Reviews';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Services from './components/Services';

import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [showCart, setShowCart] = useState(false);

  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Navbar setShowCart={setShowCart} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/Services" element={<Services />} />
          </Routes>
          <Cart showCart={showCart} setShowCart={setShowCart} />
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;