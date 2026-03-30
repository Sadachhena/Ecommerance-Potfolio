import React, { useState } from "react";
import { pData } from "../Product/ProductData";
import { useOutletContext } from "react-router-dom";

const ProductsAll = () => {

  const { cart, setcart } = useOutletContext() || {};

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  //  Filter + Sort
  let filtered = pData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen px-6 md:px-16 py-12">

      {/*  Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

        <h1 className="text-3xl md:text-4xl font-bold">
          All Products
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

      {/*  Sort */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setSort("default")}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded-lg text-sm"
        >
          Default
        </button>

        <button
          onClick={() => setSort("low")}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded-lg text-sm"
        >
          Price Low → High
        </button>

        <button
          onClick={() => setSort("high")}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded-lg text-sm"
        >
          Price High → Low
        </button>
      </div>

      {/*  Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {filtered.length === 0 && (
          <p className="text-gray-500">No products found</p>
        )}

        {filtered.map((item) => (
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
                  //  YAHAN REAL ADD TO CART LAGANA HAI
                  alert("Connect global AddToCart");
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

export default ProductsAll;