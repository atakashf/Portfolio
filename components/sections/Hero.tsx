"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
  const roles = ["System Analyst", "Technical Writer", "Quality Assurance"];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative h-screen flex items-center justify-center text-center"
      style={{
        backgroundImage: "url('/Background/Hero.png')",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      {/* overlay */}

      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/30 to-black/40"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl px-6"
      >
        {/* Title */}

        <h1
          className="text-5xl md:text-6xl font-bold mb-6 text-gray-100"
          style={{ textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}
        >
          What's Up?
        </h1>

        {/* Description */}

        <p
          className="text-lg text-gray-200 leading-relaxed mb-6"
          style={{ textShadow: "0 3px 12px rgba(0,0,0,0.6)" }}
        >
          You’ve just landed on the portfolio of{" "}
          <span className="font-semibold text-gray-100">Ataka Shafia</span>
        </p>

        {/* Animated Role */}

        <div className="h-12 mb-10 flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.h2
              key={roles[index]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-semibold text-gray-100"
            >
              {roles[index]}

              {/* blinking cursor */}

              <span className="animate-pulse ml-1">|</span>
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Buttons */}

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          {/* Download CV */}

          <a
            href="https://drive.google.com/file/d/1trYCBFHjDkaId0MyQIQcKqJkOk_HTPkI/view?usp=sharing"
            target="_blank"
            className="bg-pink-500 hover:bg-blue-600 transition-colors duration-300 text-gray-100 font-semibold px-8 py-3 rounded-lg shadow-lg"
          >
            Download CV
          </a>

          {/* Explore Projects */}

          <a
            href="#projects"
            className="bg-blue-600 hover:bg-pink-500 transition-colors duration-300 text-gray-100 font-semibold px-8 py-3 rounded-lg shadow-lg"
          >
            Explore My Projects
          </a>
        </div>
      </motion.div>
    </section>
  );
}
