import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <h3>My React App</h3>
      <Link to="/">Home</Link> | {""}
      <Link to="/products">Products</Link> | {""}
      <Link to="/contact">Contact</Link> |{""}
      <Link to="/Ajax">Ajax</Link> | {""}
      <Link to="/watch">StopWatch</Link> | {""}
      <Link to="/session-login">SessionLogin</Link>
      <hr />
    </div>
  );
}

export default Navbar;
