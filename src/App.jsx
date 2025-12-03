import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Products from "./components/Products";
import Contacts from "./components/Contacts";
import Ajax from "./components/Ajax";
import Stopwatch from "./components/stopwatch";
import SessionLogin from "./components/SessionLogin";
import SessionLogout from "./components/SessionLogout";

function App() {
  const [data, setData] = useState([]);

  const addContact = (formData) => {
    setData([...data, formData]);
  };
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contacts onSubmit={addContact} />} />
        <Route path="/ajax" element={<Ajax />} />
        <Route path="/watch" element={<Stopwatch />} />
        <Route path="/session-login" element={<SessionLogin />} />
        <Route path="/session-logout" element={<SessionLogout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
