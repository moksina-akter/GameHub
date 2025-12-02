import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.avif";

const featuredDeveloper = [
  {
    id: 1,
    name: "Alice Johnson",
    photo: img1,
    description: "Indie developer focusing on immersive RPG experiences.",
  },
  {
    id: 2,
    name: "Bob Smith",
    photo: img2,
    description:
      "Puzzle and strategy game creator with a passion for fun mechanics.",
  },
  {
    id: 3,
    name: "Carol Lee",
    photo: img3,
    description: "VR and AR game enthusiast developer.",
  },
  {
    id: 4,
    name: "David Kim",
    photo: img4,
    description: "Indie mobile game developer.",
  },
  {
    id: 5,
    name: "Eva Green",
    photo: img3,
    description: "2D and 3D game designer.",
  },
];

const FeaturedDevelopers = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    centerMode: false,
    centerPadding: "0px",
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="mb-12 mx-auto px-4  ">
      <h2
        className="text-3xl font-bold mt-6 text-center text-gray-600
 mb-6"
      >
        Featured Developers
      </h2>

      <Slider {...settings} className="!overflow-visible">
        {featuredDeveloper.map((dev) => (
          <motion.div
            key={dev.id}
            className="bg-white p-6 rounded-2xl flex flex-col items-center text-center shadow-lg mx-3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className=" flex flex-col items-center">
              <img
                src={dev.photo}
                alt={dev.name}
                className="w-24 h-24 rounded-full mb-4 object-cover border-2 border-purple-300"
              />{" "}
            </div>
            <h3 className="font-semibold text-lg mb-2 text-purple-900">
              {dev.name}
            </h3>
            <p className="text-sm text-gray-700">{dev.description}</p>
          </motion.div>
        ))}
      </Slider>
    </div>
  );
};

export default FeaturedDevelopers;
