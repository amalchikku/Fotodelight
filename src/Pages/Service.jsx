import React from "react";
import { motion } from "framer-motion";

function Service() {
  const services = [
    {
      title: "Wedding Photography",
      desc: "Professional wedding photography services focused on capturing genuine emotions, timeless moments, and beautiful details from your special day."
    },
    {
      title: "Studio Photography",
      desc: "High-quality studio photography with creative lighting, composition, and professional editing to reflect your vision beautifully."
    },
    {
      title: "Fashion Photography",
      desc: "A refined balance of confidence and simplicity, where every detail is intentional and style feels effortless."
    }
  ];

  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          What We Offer
        </motion.h2>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: index * 0.15
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="p-8 bg-white/10 backdrop-blur rounded-2xl shadow-lg
                         hover:shadow-2xl hover:-translate-y-2 transition-all"
            >
              <h3 className="text-xl font-semibold mb-4">
                {service.title}
              </h3>
              <p className="text-gray-300">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Service;
