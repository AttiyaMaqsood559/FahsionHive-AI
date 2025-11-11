import React from "react";

const Navbar = ({ cartCount = 0, onOpenCart = () => {} }) => {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold text-pink-600 tracking-wider">
          FashionHive AI
        </h1>

        <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <li className="hover:text-pink-600 transition cursor-pointer">
            Home
          </li>
          <li className="hover:text-pink-600 transition cursor-pointer">
            Shop
          </li>
          <li className="hover:text-pink-600 transition cursor-pointer">
            New In
          </li>
          <li className="hover:text-pink-600 transition cursor-pointer">
            Fabrics
          </li>
          <li className="hover:text-pink-600 transition cursor-pointer">
            Contact
          </li>
        </ul>

        <div className="flex space-x-4 text-gray-700">
          <button
            onClick={onOpenCart}
            className="hover:text-pink-600 transition relative"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-pink-600 text-white rounded-full text-xs px-2">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
