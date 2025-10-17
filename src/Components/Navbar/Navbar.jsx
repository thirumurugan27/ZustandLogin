// ...existing code...
import React from "react";
import {Link, useLocation} from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/home" className="text-xl font-semibold text-gray-800">
              MyApp
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <Link
              to="/home"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive("/home")
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Home
            </Link>

            <Link
              to="/profile"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive("/profile")
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Profile
            </Link>
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium bg-red-600 text-white hover:bg-red-700`}
            >
              logout
            </Link>
          </div>

          <div className="md:hidden">
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
// ...existing code...
