import { BrowserRouter, Route, Routes } from "react-router-dom";
import Nav from "./Nav";
import Home from "./Home";
import Addbook from "./Addbook";
import "./App.css";
const App = () => {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<Addbook />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
