import React from "react";

const PackageCard = ({ image, title, price, description }) => {
  return (
    <div
      className="bg-gradient-to-br from-white to-rose-50 rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between h-[220px]">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-rose-600 font-bold text-xl mt-1">${price}</p>
          <p className="text-gray-600 text-sm mt-2">
            {description || "Explore this amazing trip with us!"}
          </p>
        </div>

        <button className="mt-4 w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-2 rounded-xl shadow hover:from-pink-600 hover:to-rose-700 transition">
          Book This
        </button>
      </div>
    </div>
  );
};

export default PackageCard;
