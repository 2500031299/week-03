import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl p-4 flex flex-col justify-between">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-40 w-full object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold">{product.title}</h3>
      <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
      <div className="flex justify-between mt-3 items-center">
        <span className="font-bold text-green-600">${product.price}</span>
        <span className="text-yellow-500">⭐ {product.rating}</span>
      </div>
    </div>
  );
};

export default ProductCard;
