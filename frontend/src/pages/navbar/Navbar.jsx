import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white shadow">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-6 h-16">
        {/* Left side - Site Name */}
        <div className="text-xl font-bold text-blue-600">DesignVista</div>

        {/* Center - Menu */}
        <div className="flex items-center space-x-8 md:space-x-12">
          <Link
            to="/home"
            className="flex items-center text-blue-900 font-semibold text-lg"
          >
            Home
          </Link>
          <Link
            to="/services"
            className="flex items-center text-blue-900 font-semibold text-lg"
          >
            Services
          </Link>
          {/* <Link
            to="/projects"
            className="flex items-center text-blue-900 font-semibold text-lg"
          >
            Projects
          </Link> */}
          <Link
            to="/contactform"
            className="flex items-center text-blue-900 font-semibold text-lg"
          >
            Contact
          </Link>
        </div>

        {/* Right side - Login Button */}
        {/* <div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Login
          </button>
        </div> */}
      </div>
    </header>
  );
};

export default Navbar;
