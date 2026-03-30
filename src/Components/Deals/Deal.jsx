import React from "react";
import { pData } from "../Product/ProductData";

const Deals = () => {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen px-6 md:px-16 py-12">

      {/*  Hero Section */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-700 text-white p-8 md:p-12 rounded-2xl mb-12 shadow-lg">
        <h1 className="text-3xl md:text-5xl font-bold mb-3">
          Hot Deals 🔥
        </h1>
        <p className="max-w-xl text-sm md:text-base opacity-90">
          Grab the best offers before they’re gone. Limited time discounts on top products.
        </p>
      </div>

      {/* 🛍️ Deals Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {pData.map((item) => {

          //  Fake discount (UI purpose)
          const discount = 20;
          const newPrice = item.price - (item.price * discount) / 100;

          return (
            <div
              key={item.id}
              className="bg-gray-100 dark:bg-gray-900 p-4 rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.03] transition"
            >

              {/* Image */}
              <div className="relative">
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-xl"
                />

                {/* Discount Badge */}
                <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  -{discount}%
                </span>
              </div>

              {/* Info */}
              <div className="mt-4">
                <h3 className="text-sm font-semibold mb-1">
                  {item.name}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="text-violet-600 font-bold">
                    ${newPrice.toFixed(2)}
                  </span>
                  <span className="text-gray-500 line-through text-xs">
                    ${item.price}
                  </span>
                </div>

                {/* Button */}
                <button className="mt-3 w-full bg-violet-600 hover:bg-violet-700 text-white py-2 rounded-lg text-sm transition">
                  Grab Deal
                </button>
              </div>

            </div>
          );
        })}

      </div>

      {/*  Bottom CTA */}
      <div className="mt-16 text-center bg-gray-100 dark:bg-gray-900 py-10 rounded-2xl shadow">
        <h2 className="text-xl md:text-2xl font-semibold mb-3">
          Don’t miss out!
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
          These deals won’t last forever. Shop now before it’s too late.
        </p>
        <button className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-2 rounded-lg transition">
          Shop Now
        </button>
      </div>

    </div>
  );
};

export default Deals;