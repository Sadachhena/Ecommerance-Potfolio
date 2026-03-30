import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-black dark:text-white mt-16">

      <div className="px-6 md:px-16 py-12 grid md:grid-cols-4 gap-10">

        {/* 🔥 Brand */}
        <div>
          <h2 className="text-2xl font-bold mb-3">MyStore</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Building modern ecommerce experiences with clean design and powerful functionality.
          </p>

          {/* Social */}
          <div className="flex gap-3 mt-4">
            <span className="p-2 bg-white dark:bg-black rounded-full cursor-pointer hover:scale-110 transition">
              <FaFacebookF />
            </span>
            <span className="p-2 bg-white dark:bg-black rounded-full cursor-pointer hover:scale-110 transition">
              <FaTwitter />
            </span>
            <span className="p-2 bg-white dark:bg-black rounded-full cursor-pointer hover:scale-110 transition">
              <FaInstagram />
            </span>
            <span className="p-2 bg-white dark:bg-black rounded-full cursor-pointer hover:scale-110 transition">
              <FaGithub />
            </span>
          </div>
        </div>

        {/* 🔥 Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
            <li className="hover:text-violet-600 cursor-pointer">Home</li>
            <li className="hover:text-violet-600 cursor-pointer">Shop</li>
            <li className="hover:text-violet-600 cursor-pointer">Deals</li>
            <li className="hover:text-violet-600 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* 🔥 Support */}
        <div>
          <h3 className="font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
            <li className="hover:text-violet-600 cursor-pointer">Help Center</li>
            <li className="hover:text-violet-600 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-violet-600 cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* 🔥 Newsletter */}
        <div>
          <h3 className="font-semibold mb-3">Subscribe</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            Get latest deals and updates.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full p-2 rounded-l-lg outline-none bg-white dark:bg-black border dark:border-gray-700"
            />
            <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 rounded-r-lg">
              Go
            </button>
          </div>
        </div>

      </div>

      {/* 🔥 Bottom */}
      <div className="border-t dark:border-gray-700 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
        © 2026 MyStore. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;