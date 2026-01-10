import React from "react";
import { motion } from "framer-motion";
import img1 from "../assets/Babyshoot.jpg";
import img2 from "../assets/black&white.jpg";
import img3 from "../assets/outdoor.jpg";
import img4 from "../assets/modellingshoot.jpg";
import img5 from "../assets/prewedding.jpg";
import img6 from "../assets/wildlyfe.jpg";
import img7 from "../assets/theyyam.jpg";

const images = [
  { src: img1, title: "Baby Shoot" },
  { src: img2, title: "Black & White" },
  { src: img3, title: "Outdoor Shoot" },
  { src: img4, title: "Creative Studio" },
  { src: img5, title: "PreWedding" },
  { src: img6, title: "WildLife" },
  { src: img7, title: "Artistic View" },
];

function Grid() {
  return (
    <section
      id="gallery"
      className="py-24 bg-gradient-to-br from-black via-gray-900 to-black text-white"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-4xl font-bold text-center mb-4"
        >
          Our Works
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center text-gray-400 mb-16 max-w-xl mx-auto"
        >
          Fashion becomes expression here—quiet, powerful, and shaped by attitude as much as design.
        </motion.p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[200px]">
          {images.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: index * 0.12
              }}
              viewport={{ once: true, amount: 0.2 }}

              // FULL-TIME subtle floating animation
              animate={{
                y: [0, -6, 0]
              }}
              transition={{
                duration: 4 + index,
                repeat: Infinity,
                ease: "easeInOut"
              }}

              className={`relative group overflow-hidden rounded-2xl shadow-lg
              ${index === 0 || index === 3 ? "md:row-span-2" : ""}`}
            >
              {/* Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <h3 className="text-white text-xl font-semibold tracking-wide">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Grid;
