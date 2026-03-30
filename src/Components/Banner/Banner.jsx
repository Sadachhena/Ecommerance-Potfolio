import React, { useEffect, useState } from "react";

import Banner1 from "../../assets/hero/sale.png";
import Banner2 from "../../assets/hero/shopping.png";
import Banner3 from "../../assets/hero/women.png";

const Banner = () => {

  const slides = [
    {
      img: Banner1,
      title: "30% Off On Women's Wear",
      desc: "Discover the latest fashion with amazing discounts.",
      button: "Order Now"
    },
    {
      img: Banner2,
      title: "Big Shopping Sale",
      desc: "Shop trendy outfits at the best price.",
      button: "Shop Now"
    },
    {
      img: Banner3,
      title: "New Fashion Collection",
      desc: "Upgrade your wardrobe with modern styles.",
      button: "Buy Now"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section className="relative h-[60vh] max-w-[1400px] mx-auto overflow-hidden bg-gray-100 dark:bg-black">

      {/* Background */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-blue-400 clip-diagonal z-0 dark:hidden"></div>

      <div className="hidden dark:block absolute right-0 top-0 w-1/2 h-full bg-gradient-to-r from-purple-600 to-blue-600 clip-diagonal z-0"></div>

      {/* SLIDER CONTAINER */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >

        {slides.map((slide, index) => (
          <div
            key={index}
            className="min-w-full flex items-center justify-between px-10 relative z-10"
          >

            {/* TEXT */}
            <div className="max-w-lg">
              <h1 className="text-4xl font-bold text-black dark:text-white">
                {slide.title}
              </h1>

              <p className="mt-4 text-gray-600 dark:text-gray-300">
                {slide.desc}
              </p>

              <button className="mt-6 px-6 py-3 rounded-lg text-white font-semibold
              bg-gradient-to-r from-pink-500 to-orange-400
              dark:from-purple-500 dark:to-blue-500
              hover:scale-105 transition duration-300 shadow-lg">
                {slide.button}
              </button>
            </div>

            {/* IMAGE */}
            <div className="w-[350px]">
              <img
                src={slide.img}
                alt="banner"
                className="w-full object-contain"
              />
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Banner;