import React from "react";
import ClothesCard from "./ClothesCard";

const ClothesList = ({ data, addToCart, openQuickView }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
    {data.length > 0 ? (
      data.map((item) => (
        <ClothesCard
          key={item.id}
          item={item}
          addToCart={addToCart}
          openQuickView={openQuickView}
        />
      ))
    ) : (
      <p className="text-center col-span-full text-gray-500">No items found</p>
    )}
  </div>
);

export default ClothesList;
