import React from "react";
import PackageCard from "./PackageCard";

const packages = [
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "Goa Getaway",
    price: 499,
    description: "Sunny beaches, nightlife & relaxation."
  },
{
  image: "/dubial.png",
  title: "Dubai Luxury Trip",
  price: 999,
  description: "Luxury shopping, skyscrapers & desert safari."
},
  {
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    title: "Paris Romantic Escape",
    price: 1499,
    description: "Eiffel Tower, romance & French cuisine."
  }
];

const PackagesSection = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-blue-50 via-rose-50 to-pink-50">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
        Popular Packages
      </h2>
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-3 px-4">
        {packages.map((pkg, index) => (
          <PackageCard key={index} {...pkg} />
        ))}
      </div>
    </section>
  );
};

export default PackagesSection;
