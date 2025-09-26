import { Link, useLocation } from "react-router-dom";

function Navbar(): JSX.Element {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h1>Cypress</h1>
      </div>
      <div className="nav-links">
        <Link
          to="/"
          className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
        >
          Home
        </Link>
        <Link
          to="/login"
          className={`nav-link ${
            location.pathname === "/login" ? "active" : ""
          }`}
        >
          Login
        </Link>
        <Link
          to="/signup"
          className={`nav-link ${
            location.pathname === "/signup" ? "active" : ""
          }`}
        >
          Sign Up
        </Link>
        <Link
          to="/employees"
          className={`nav-link ${
            location.pathname === "/employees" ? "active" : ""
          }`}
        >
          Employees
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
