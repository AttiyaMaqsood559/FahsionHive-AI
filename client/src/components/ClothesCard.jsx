import React, { useState } from "react";

const ClothesCard = ({ item, addToCart, openQuickView }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 shadow-lg rounded-xl overflow-hidden transform transition-transform duration-500 ${
        hovered ? "scale-105 rotate-2 shadow-2xl" : ""
      }`}
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-72 object-cover rounded-t-xl cursor-pointer"
        onClick={() => openQuickView(item)}
      />

      <div className="p-4">
        <h2 className="font-bold text-lg">{item.name}</h2>
        <p className="text-sm text-gray-500">{item.brand}</p>

        <p className="text-pink-600 font-semibold mt-2">Rs {item.price}</p>

        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          <span className="bg-gray-200 px-2 py-1 rounded">{item.type}</span>
          <span className="bg-gray-200 px-2 py-1 rounded">{item.fabric}</span>
          <span className="bg-gray-200 px-2 py-1 rounded">{item.color}</span>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => addToCart(item)}
            className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-500 transition duration-300"
          >
            Add to Cart
          </button>

          <button
            onClick={() => openQuickView(item)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-500 transition duration-300"
          >
            Quick View
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClothesCard;
