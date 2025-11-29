import React from "react";

const AboutUs = () => {
  return (
    <div className="h-96 rounded flex flex-col items-center justify-center bg-base-200 p-10">
      <title>About</title>
      <h1 className="text-4xl font-bold text-purple-800 mb-5">
        About Game-Hub
      </h1>
      <p className="max-w-xl text-center text-gray-700 text-lg">
        Welcome to{" "}
        <span className="font-semibold text-purple-700">GameHub</span>! We bring
        you the latest and most popular games around the world. Discover,
        explore, and download your favorite games easily. GameHub is built with
        React, Firebase, and lots of love .
      </p>
    </div>
  );
};

export default AboutUs;
