import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import ItemDetail from './components/ItemDetail';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav className="navbar">
          <a href="/">Product Catalog</a>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/item/:itemIndex" element={<ItemDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
