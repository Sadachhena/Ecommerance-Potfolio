import React from "react";
import { FaUsers, FaBullseye, FaRocket } from "react-icons/fa";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen px-6 md:px-16 py-12">

      {/* Hero */}
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          About Us
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          We are passionate about building modern, user-friendly digital experiences that solve real problems and deliver real value.
        </p>
      </div>

      {/* Image + Story */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt=""
          className="w-full h-[300px] md:h-[400px] object-cover rounded-2xl shadow-lg"
        />

        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Our Story
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            We started with a simple goal — to create clean, efficient, and beautiful web applications. Over time, we’ve grown into a team that focuses on performance, design, and user experience.
          </p>
          <p className="text-gray-500 dark:text-gray-400">
            Our journey is driven by continuous learning and building products that actually matter.
          </p>
        </div>

      </div>

      {/* Features / Values */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">

        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-2xl shadow-md hover:scale-105 transition">
          <FaBullseye className="text-violet-600 text-2xl mb-3" />
          <h3 className="font-semibold text-lg mb-2">Our Mission</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            To deliver high-quality digital solutions that are fast, scalable, and user-focused.
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-2xl shadow-md hover:scale-105 transition">
          <FaRocket className="text-violet-600 text-2xl mb-3" />
          <h3 className="font-semibold text-lg mb-2">Our Vision</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            To become a leading name in modern web development and innovative design.
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-2xl shadow-md hover:scale-105 transition">
          <FaUsers className="text-violet-600 text-2xl mb-3" />
          <h3 className="font-semibold text-lg mb-2">Our Team</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            A group of passionate developers focused on creating meaningful user experiences.
          </p>
        </div>

      </div>

      {/* CTA */}
      <div className="text-center bg-violet-600 text-white py-10 rounded-2xl shadow-lg">
        <h2 className="text-2xl md:text-3xl font-semibold mb-3">
          Want to work with us?
        </h2>
        <p className="mb-5 text-sm md:text-base opacity-90">
          Let’s build something amazing together.
        </p>
        <button className="bg-white text-violet-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
         <Link to={'/contact-us'}> Contact Us</Link>
        </button>
      </div>

    </div>
  );
};

export default About;