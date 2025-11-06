import { NavLink } from "react-router-dom";
import "./Navbar.css";
export default function Navbar() {
  return (
    <nav className="navbar-container">
      <div className="navbar-holder">
        <NavLink to="/" className="NavLink" id="l1">
          Home
        </NavLink>
        <NavLink to="/about" className="NavLink" id="2">
          About
        </NavLink>
        <NavLink to="/project" className="NavLink" id="2">
          Project
        </NavLink>
        <NavLink to="/contact" className="NavLink" id="2">
          Contact
        </NavLink>
        <NavLink className="NavLink" id="2">
          Views
        </NavLink>
      </div>
    </nav>
  );
}
