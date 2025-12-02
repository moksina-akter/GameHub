import React from "react";
import { motion } from "framer-motion";
import gameIllustration from "../assets/gettyimages-1146577830-612x612.jpg"; // replace with your image

const stats = [
  { label: "Games", value: 350 },
  { label: "Top Developers", value: 50 },
  { label: "Downloads", value: "1M+" },
];

const AboutUs = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-base-200 p-6 md:p-10">
      <title>About GameHub</title>

      <motion.h1
        className="text-3xl font-bold mt-6 text-center text-gray-600
 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        About GameHub
      </motion.h1>

      {/* Illustration */}
      <motion.img
        src={gameIllustration}
        alt="Game Illustration"
        className="w-64 md:w-96 rounded-2xl mb-6"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Optimized Description */}
      <motion.p
        className="max-w-3xl text-center text-gray-700 text-lg leading-relaxed mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <span className="font-semibold text-purple-700">GameHub</span> is your
        ultimate destination to discover, explore, and download the latest and
        most popular games worldwide. We provide a clean, distraction-free
        experience, so every gamer finds what they love — quickly and easily.
        <br />
        <br />
        Built with modern technologies like{" "}
        <span className="text-purple-800 font-semibold">
          React, Firebase, and Tailwind CSS
        </span>
        , GameHub ensures fast performance, secure data, and seamless
        navigation. No login is required to browse — we believe gaming
        information should be open and accessible for everyone.
        <br />
        <br />
        Whether you’re a casual gamer, a dedicated player, or just exploring,
        <span className="font-semibold text-purple-700"> GameHub</span> makes
        discovering top-rated games effortless and fun. We constantly improve
        our platform, add new features, and strive to make your gaming journey
        enjoyable.
      </motion.p>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 w-full max-w-3xl">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            className="bg-white/50 backdrop-blur-lg rounded-xl p-6 shadow-lg hover:scale-105 transition-transform text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <p className="text-3xl font-bold text-purple-800 mb-2">
              {item.value}
            </p>
            <p className="text-gray-700 font-medium">{item.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.p
        className="text-center text-gray-600 text-lg max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        Join <span className="font-semibold text-purple-700">GameHub</span>{" "}
        today and explore the best games, connect with top developers, and
        elevate your gaming experience.
      </motion.p>
    </div>
  );
};

export default AboutUs;
