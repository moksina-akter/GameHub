import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/30 z-50">
      <div className="flex flex-col items-center">
        <span className="loading loading-spinner loading-xl"></span>
        <p className="mt-4 text-purple-700 text-lg font-semibold">Loading...</p>
      </div>
    </div>
  );
};

export default Loading;
