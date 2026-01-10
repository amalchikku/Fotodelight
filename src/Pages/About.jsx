import React from "react";
import { motion } from "framer-motion";
import abtimg from "../assets/black&white.jpg";

function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <motion.img
          src={abtimg}
          alt="about"
          className="rounded-2xl shadow-2xl"
          initial={{ opacity: 0, x: -80, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        />

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About Our Team
          </h2>

          <p className="text-gray-300 mb-4">
            We are a passionate team of photographers and visual storytellers dedicated to capturing moments that last a lifetime.
          </p>

          <p className="text-gray-300 mb-6">
            Our mission is to blend creativity, emotion, and technical excellence to create powerful images that tell your story beautifully.
          </p>

          <ul className="space-y-3">
            <li>📸 Authentic & expressive photography</li>
            <li>📸 Professional editing & color grading</li>
            <li>📸 High-resolution images for web & print</li>
            <li>📸 Fully responsive galleries</li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
