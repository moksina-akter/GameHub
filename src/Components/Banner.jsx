import React from "react";
import { motion } from "framer-motion";
import game1 from "../assets/game1.jpg";
import game2 from "../assets/ggame2.png";
import game3 from "../assets/gamee3.jpg";

const Banner = () => {
  const slides = [
    { img: game1, title: "Epic Adventure" },
    { img: game2, title: "Battle Royale" },
    { img: game3, title: "Mystery Quest" },
  ];

  return (
    <div className="carousel w-full">
      {slides.map((slide, index) => (
        <div
          key={index}
          id={`slide${index + 1}`}
          className="carousel-item relative w-full"
        >
          <motion.img
            src={slide.img}
            className="w-full h-96 object-cover"
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.08 }}
          />

          <motion.div
            className="absolute bottom-10 left-5 bg-black/50 text-white px-4 py-2 rounded-lg"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold">{slide.title}</h2>
          </motion.div>

          <div className="absolute left-5 right-5 top-1/2 flex justify-between -translate-y-1/2">
            <a
              href={`#slide${index === 0 ? slides.length : index}`}
              className="btn btn-circle bg-purple-700 text-white hover:bg-purple-900"
            >
              ❮
            </a>
            <a
              href={`#slide${index === slides.length - 1 ? 1 : index + 2}`}
              className="btn btn-circle bg-purple-700 text-white hover:bg-purple-900"
            >
              ❯
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Banner;
