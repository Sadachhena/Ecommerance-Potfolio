import React from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen px-6 md:px-16 py-12">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold mb-3">
          Contact Us
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Have questions or need help? Reach out to us anytime — we’re here to help you.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* Left Info */}
        <div className="space-y-6">

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-gray-100 dark:bg-gray-900 shadow-md hover:scale-[1.02] transition">
            <FaMapMarkerAlt className="text-violet-600 text-xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Address</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Islamabad, Pakistan
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-gray-100 dark:bg-gray-900 shadow-md hover:scale-[1.02] transition">
            <FaPhone className="text-violet-600 text-xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Phone</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                +92 316-6046910
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-gray-100 dark:bg-gray-900 shadow-md hover:scale-[1.02] transition">
            <FaEnvelope className="text-violet-600 text-xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Email</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                sadachhena@gmail.com
              </p>
            </div>
          </div>

        </div>

        {/* Right Form */}
        <div className="bg-gray-100 dark:bg-gray-900 p-6 md:p-8 rounded-2xl shadow-lg">

          <form className="space-y-5">

            <div>
              <label className="text-sm">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full mt-1 p-3 rounded-lg bg-white dark:bg-black border dark:border-gray-700 outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="text-sm">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-1 p-3 rounded-lg bg-white dark:bg-black border dark:border-gray-700 outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="text-sm">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full mt-1 p-3 rounded-lg bg-white dark:bg-black border dark:border-gray-700 outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-lg transition font-semibold"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Contact;