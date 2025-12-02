import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      onClick={() => setMenuOpen(false)} // close menu on click
      className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200
        ${pathname === to
          ? "bg-emerald-600 text-white"
          : "text-gray-800 hover:bg-emerald-100 hover:text-emerald-700"
        }`}
    >
      {children}
    </Link>
  );

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        {/* Brand */}
        <Link
          to="/"
          className="text-2xl font-extrabold text-emerald-700 tracking-tight"
        >
          BioCompanion
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-2">
          <NavLink to="/">Home</NavLink>
          {user && (
            <>
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/profile">Profile</NavLink>
              <NavLink to="/data-input">Data Input</NavLink>
              <NavLink to="/community">Community</NavLink>
              <NavLink to="/gamification">Gamification</NavLink>
              <NavLink to="/notifications">Notifications</NavLink>
            </>
          )}
        </div>

        {/* Auth Buttons – Desktop */}
        <div className="hidden md:flex items-center space-x-3">
          {user ? (
            <button
              onClick={logout}
              className="px-4 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-emerald-600 text-emerald-700 rounded-full hover:bg-emerald-50 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-gray-700 rounded hover:bg-emerald-100 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <div className="flex flex-col px-4 pt-4 pb-2 space-y-1">
            <NavLink to="/">Home</NavLink>
            {user && (
              <>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/profile">Profile</NavLink>
                <NavLink to="/data-input">Data Input</NavLink>
                <NavLink to="/community">Community</NavLink>
                <NavLink to="/gamification">Gamification</NavLink>
                <NavLink to="/notifications">Notifications</NavLink>
              </>
            )}
            <div className="mt-3 flex flex-col space-y-2">
              {user ? (
                <button
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="w-full px-4 py-2 border border-emerald-600 text-emerald-700 rounded-full hover:bg-emerald-50 transition text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMenuOpen(false)}
                    className="w-full px-4 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition text-center"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
