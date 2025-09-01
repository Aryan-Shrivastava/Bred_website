import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-l from-[#8b5cf6] to-[#6b21a8] shadow-lg rounded-3xl w-full max-w-7xl mx-auto px-4">
      {/* <div className="flex-shrink-0 flex items-center">
            <div className="bg-white p-2 rounded-lg">
              <span className="text-indigo-600 font-bold text-xl">📚 BRED</span>
            </div>
          </div> */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                to="/"
                className="text-white px-3 py-2 rounded-md text-2xl font-medium transition-transform duration-200 transform hover:scale-110"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-white px-3 py-2 rounded-md text-2xl font-medium transition-transform duration-200 transform hover:scale-110"
              >
                About
              </Link>
              <Link
                to="/theory"
                className="text-white px-3 py-2 rounded-md text-2xl font-medium transition-transform duration-200 transform hover:scale-110"
              >
                Theory
              </Link>
              <Link
                to="/courses"
                className="text-white px-3 py-2 rounded-md text-2xl font-medium transition-transform duration-200 transform hover:scale-110"
              >
                Courses
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search courses..."
                className="bg-white border border-gray-300 rounded-2xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
              />
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2 rounded-md transition-colors duration-200"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-indigo-700">
            <Link
              to="/"
              className="text-white block px-3 py-2 rounded-md text-xl font-semibold transition-transform duration-200 transform hover:scale-110"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-white block px-3 py-2 rounded-md text-xl font-semibold transition-transform duration-200 transform hover:scale-110"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/theory"
              className="text-white block px-3 py-2 rounded-md text-xl font-semibold transition-transform duration-200 transform hover:scale-110"
              onClick={() => setIsMenuOpen(false)}
            >
              Theory
            </Link>
            <Link
              to="/courses"
              className="text-white block px-3 py-2 rounded-md text-xl font-semibold transition-transform duration-200 transform hover:scale-110"
              onClick={() => setIsMenuOpen(false)}
            >
              Courses
            </Link>
            {/* Mobile Search */}
            <div className="px-3 py-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="w-full bg-white border border-gray-300 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
