import React from "react";

const QuickViewModal = ({ item, closeModal }) => {
  if (!item) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-6 w-96 relative animate-quick-in">
        <button
          className="absolute top-2 right-2 text-gray-600 hover:text-pink-600"
          onClick={closeModal}
        >
          ✖
        </button>
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-64 object-cover rounded-xl mb-4"
        />
        <h2 className="font-bold text-xl">{item.name}</h2>
        <p className="text-gray-500">{item.brand}</p>
        <p className="text-pink-600 font-semibold mt-2">Rs {item.price}</p>
        <p className="text-gray-600 mt-2 text-sm">{item.description}</p>
      </div>
    </div>
  );
};

export default QuickViewModal;
