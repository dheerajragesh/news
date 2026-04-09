import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

const Header = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg bg-black shadow-sm py-4">
      <div className="container-fluid">
        {/* Logo with your image */}
        <Link className="navbar-brand d-flex align-items-center fw-bold fs-4 text-white" to="/">
          <img
            src="/logo.png"  // Put your image file as public/logo.png or adjust path accordingly
            className="me-2"
            style={{ height: 50, width: 50, objectFit: "contain" }}
          />
          NewsApp
        </Link>

        {/* Hamburger for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            {location.pathname !== "/" && (
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    "nav-link fw-bold me-3 " +
                    (isActive ? "text-warning" : "text-white")
                  }
                  style={{ transition: "color 0.3s" }}
                >
                  Home
                </NavLink>
              </li>
            )}
            {location.pathname !== "/categories" && (
              <li className="nav-item">
                <NavLink
                  to="/categories"
                  className={({ isActive }) =>
                    "nav-link fw-bold me-3 " +
                    (isActive ? "text-warning" : "text-white")
                  }
                  style={{ transition: "color 0.3s" }}
                >
                  Categories
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Custom inline CSS for hover */}
      <style>
        {`
          .nav-link:hover {
            color: orange !important;
          }
          .navbar-toggler-icon {
            filter: invert(1); /* Make hamburger white on black background */
          }
        `}
      </style>
    </nav>
  );
};

export default Header;