import React from "react";

const Loader = ({ size = 48 }) => {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div
        className="animate-spin rounded-full border-4 border-gray-300 border-t-blue-500"
        style={{ width: size, height: size }}
        role="status"
        aria-label="Loading"
      ></div>
    </div>
  );
};

export default Loader;