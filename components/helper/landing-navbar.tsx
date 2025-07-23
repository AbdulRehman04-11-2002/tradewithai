import Link from 'next/link';
import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-12 py-4 bg-blue-50">
      <div className="flex items-center">
        <span className="text-4xl font-bold text-gray-900">
          Tredora<span className="text-blue-600">.io</span>
        </span>
      </div>

      <div className="flex items-center space-x-6 md:space-x-12 ml-auto">
        <div className="hidden md:flex items-center space-x-10">
          <Link href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            About
          </Link>
          <Link href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            Features
          </Link>
          <Link href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            Blogs
          </Link>
          <Link href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            Contact
          </Link>
        </div>

        <div className="flex items-center space-x-3">
          <Link href="/login">
            <button className="text-gray-700 hover:text-gray-900 font-medium px-4 py-2">
              Sign In
            </button>
          </Link>
          <Link href="/register">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium">
              Sign Up
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
