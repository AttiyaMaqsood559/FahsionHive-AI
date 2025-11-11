import React from "react";

const SearchBar = ({ searchTerm, setSearchTerm }) => (
  <div className="my-6 flex justify-center">
    <input
      type="text"
      placeholder="Search clothes..."
      className="w-96 p-3 rounded-xl border-2 border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400 transition duration-300"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>
);

export default SearchBar;
