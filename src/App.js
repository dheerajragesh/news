import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Header from "./components/Header";
import Footer from "./components/Footer"; // imported Footer
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <div className="container my-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
          </Routes>
        </div>
        {/* Render Footer to remove ESLint warning */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;