import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

const Header = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark book-navbar shadow-sm py-4">
      <div className="container-fluid">
        {/* Logo with your image */}
        <Link className="navbar-brand d-flex align-items-center fw-bold fs-4 book-brand" to="/">
          <img
            src="/logo.png"  // Put your image file as public/logo.png or adjust path accordingly
            className="me-2"
            style={{ height: 50, width: 50, objectFit: "contain" }}
          />
          NewsApp
        </Link>

        {/* Hamburger for mobile */}
        <div className="d-flex flex-grow-1 justify-content-center d-lg-none">
          <button
            className="navbar-toggler book-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        {/* Menu Links */}
        <div className="collapse navbar-collapse justify-content-lg-end justify-content-center" id="navbarNav">
          <ul className="navbar-nav">
            {location.pathname !== "/" && (
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    "nav-link fw-semibold me-3 book-link " +
                    (isActive ? "book-link-active" : "")
                  }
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
                    "nav-link fw-semibold me-3 book-link " +
                    (isActive ? "book-link-active" : "")
                  }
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
          .book-navbar {
            background: linear-gradient(120deg, #2b1b14 0%, #4a2c1c 100%);
            border-bottom: 1px solid rgba(248, 241, 232, 0.12);
          }
          .book-brand {
            color: #f8f1e8 !important;
            letter-spacing: 0.3px;
          }
          .book-link {
            color: #f1e6d6 !important;
            transition: color 0.25s ease;
          }
          .book-link-active,
          .book-link:hover {
            color: #f3c26b !important;
          }
          .book-toggler {
            width: 40px;
            height: 36px;
            padding: 0;
            border-radius: 10px;
            border: 1px solid rgba(243, 194, 107, 0.5);
            background: rgba(248, 241, 232, 0.08);
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .book-toggler:focus {
            box-shadow: 0 0 0 0.15rem rgba(243, 194, 107, 0.35);
          }
          .navbar-toggler-icon {
            filter: brightness(0) invert(1);
            width: 20px;
            height: 20px;
          }
        `}
      </style>
    </nav>
  );
};

export default Header;
