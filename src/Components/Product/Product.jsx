import React from "react";
import { pData } from "./ProductData";
import { FaStar } from "react-icons/fa";

const Product = ({AddtoCart}) => {

  

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors">

      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Top Selling Product For You
        </p>

        <h2 className="text-4xl font-bold mt-2 text-gray-900 dark:text-white">
          Products
        </h2>

        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>

      {/* Products Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-5">

        {pData.map((items, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group"
          >

            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={items.image}
                alt={items.name}
                className="h-64 w-full object-cover group-hover:scale-110 transition duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-4 text-center">

              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                {items.name}
              </h3>

              <p className="text-gray-500 dark:text-gray-400 text-sm">
                {items.color}
              </p>

              {/* Rating */}
              <div className="flex justify-center items-center gap-1 mt-2 text-yellow-500">
                <FaStar />
                <span className="text-gray-700 dark:text-gray-300 text-sm">
                  {items.rating}
                </span>
              </div>

              {/* Add To Cart Button */}
              <button
               
                className="mt-4 w-full py-2 rounded-lg bg-black text-white 
                hover:bg-gray-800 transition
                dark:bg-white dark:text-black dark:hover:bg-gray-200"
             onClick={() => AddtoCart(items)}
              >
                Add to Cart
              </button>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Product;