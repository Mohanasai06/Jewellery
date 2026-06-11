import React from "react";
import { motion } from "framer-motion";
import "../styles/Hero.css";
import homeBanner from "../assets/images/home-banner.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="overlay"></div>

      <img
        src={homeBanner}
        alt="Luxury Jewellery"
        className="hero-bg"
      />

      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Timeless Elegance
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Crafted for Every Occasion
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <button className="gold-btn">
            Explore Collection
          </button>

          <button className="outline-btn">
            Shop Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;