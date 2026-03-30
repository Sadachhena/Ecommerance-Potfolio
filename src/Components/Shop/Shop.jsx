import React, { useState } from "react";
import { pData } from "../Product/ProductData";
import { useOutletContext } from "react-router-dom";

const Shop = () => {

  const { cart, setcart } = useOutletContext() || {};

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  //  Filter logic
  const filteredData = pData.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || item.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen px-6 md:px-16 py-12">

      {/*  Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

        <h1 className="text-3xl md:text-4xl font-bold">
          Shop
        </h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          className="p-2 px-4 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-900 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/*  Filters */}
      <div className="flex gap-3 flex-wrap mb-10">
        {["All", "Mens", "Womens"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm transition ${
              category === cat
                ? "bg-violet-600 text-white"
                : "bg-gray-200 dark:bg-gray-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/*  Products Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {filteredData.length === 0 && (
          <p className="text-gray-500">No products found</p>
        )}

        {filteredData.map((item) => (
          <div
            key={item.id}
            className="bg-gray-100 dark:bg-gray-900 p-4 rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.03] transition"
          >

            <img
              src={item.image}
              alt=""
              className="w-full h-[180px] object-cover rounded-xl"
            />

            <div className="mt-3">
              <h3 className="text-sm font-semibold">
                {item.name}
              </h3>

              <p className="text-violet-600 font-bold mt-1">
                ${item.price}
              </p>

              <button
                onClick={() => {
                  // Add to cart trigger
                  alert("Connect AddToCart here");
                }}
                className="mt-3 w-full bg-violet-600 hover:bg-violet-700 text-white py-2 rounded-lg text-sm transition"
              >
                Add to Cart
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Shop;