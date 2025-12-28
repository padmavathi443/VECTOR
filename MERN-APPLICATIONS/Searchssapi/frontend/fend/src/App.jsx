import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Addservice from "./Addservice";
import Home from "./Home.jsx";
import Display from "./Display.jsx";
import Search from "./Search.jsx";
import Nav from "./Nav.jsx";
import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/Display" element={<Display />} />
        <Route path="/Search" element={<Search />} />
        <Route path="/Addservice" element={<Addservice />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
