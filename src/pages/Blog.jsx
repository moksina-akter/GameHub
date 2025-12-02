import React from "react";
import { FaCalendarAlt, FaUser } from "react-icons/fa";

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "Top 10 Games Dominating 2025",
      description:
        "Discover the most trending and high-rated games taking over 2025. Including gameplay insights, reviews, and performance analysis.",
      date: "Feb 2025",
      author: "GameHub Team",
      image: "https://i.ibb.co.com/9HdYH4DS/play-game1.jpg",
    },
    {
      id: 2,
      title: "Why Hollow Knight Still Reigns Supreme",
      description:
        "A deep dive into why Hollow Knight continues to dominate the Metroidvania genre—gameplay, lore, and fanbase impact.",
      date: "Jan 2025",
      author: "GameHub Editors",
      image: "https://i.ibb.co.com/s9cBngZB/hollow-knight2.jpg",
    },
    {
      id: 3,
      title: "How to Improve Your Aim in FPS Games",
      description:
        "Pro-level aim training methods used by esports players. Perfect for Valorant, CS2, and Apex Legends players.",
      date: "Dec 2024",
      author: "GameHub Guides",
      image: "https://i.ibb.co.com/Hpn458LR/images-3.jpg",
    },
  ];

  return (
    <div className=" bg-gray-100 py-16 px-6">
      {/* HEADER */}
      <h1
        className="text-3xl font-bold  text-center text-gray-600
 mb-6"
      >
        GameHub Blog
      </h1>

      {/* POSTS */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Image */}
            <img
              src={post.image}
              className="h-48 w-full object-cover"
              alt="blog banner"
            />

            {/* Content */}
            <div className="p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-800">{post.title}</h2>

              <p className="text-gray-600 text-sm leading-relaxed">
                {post.description}
              </p>

              {/* Meta */}
              <div className="flex justify-between items-center text-gray-500 text-sm pt-4 border-t">
                <span className="flex items-center gap-2">
                  <FaCalendarAlt className="text-purple-600" /> {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <FaUser className="text-indigo-600" /> {post.author}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
