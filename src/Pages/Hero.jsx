import React from "react";
import { motion } from "framer-motion";
import img from "../assets/heroimg.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center pt-24 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            “Moments,<br /> captured forever.”
          </h2>

          <p className="text-lg text-gray-300 mb-8">
            Timeless photography for meaningful stories.
          </p>

          <div className="flex gap-4">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-indigo-500 transition">
              Get Started
            </button>

            <a
              href="#gallery"
              className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition"
            >
              View Work
            </a>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, x: 80, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <img
            src={img}
            alt="hero"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
