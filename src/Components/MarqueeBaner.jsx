// MarqueeBanner.jsx
import React from "react";

const MarqueeBanner = () => {
  const message =
    " Welcome to GameHub! Discover top-rated games, latest updates & exclusive offers! Play smarter, explore faster! ";

  return (
    <div className="overflow-hidden my-6 bg-gradient-to-r rounded-2xl from-purple-700 via-purple-900 to-pink-700">
      <p className="animate-marquee px-4 py-2 text-white font-semibold whitespace-nowrap">
        {message}
      </p>

      {/* Custom CSS for marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 20s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused; /* Stop on hover */
        }
      `}</style>
    </div>
  );
};

export default MarqueeBanner;
