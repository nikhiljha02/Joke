import React, { useState } from "react";

function Card({ data, state }) {
  const [liked, setLiked] = useState({});

  function prevClick() {
    state((prev) => (prev <= 1 ? prev : prev - 1));
  }

  function nextClick() {
    state((prev) => (prev >= 31 ? 1 : prev + 1));
  }

  function toggleLike(i) {
    setLiked((prev) => ({
      ...prev,
      [i]: !prev[i],
    }));
  }

  return (
    <div className="px-4 py-8 min-h-screen bg-gray-900">
      {/* Header */}
      <h1 className="text-center text-white text-2xl font-bold mb-6">
        😂 Joke Feed
      </h1>

      {/* Buttons */}
      <div className="flex gap-3 mb-8 justify-center">
        <button
          onClick={prevClick}
          className="px-5 py-2 rounded-full bg-gray-700 text-white hover:bg-gray-600 active:scale-95 transition"
        >
          ← Prev
        </button>

        <button
          onClick={nextClick}
          className="px-5 py-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 active:scale-95 transition"
        >
          Next →
        </button>
      </div>

      {/* Grid */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((ele, i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-2xl p-5 shadow-md hover:shadow-2xl hover:-translate-y-1 transition duration-300"
          >
            {/* Joke text */}
            <p className="text-white text-sm sm:text-base leading-relaxed mb-4">
              {ele.content}
            </p>

            {/* Actions */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => toggleLike(i)}
                className="text-sm px-3 py-1 rounded-full bg-gray-700 hover:bg-gray-600 transition"
              >
                {liked[i] ? "🔥 Liked" : "👍 Like"}
              </button>

              <span className="text-gray-400 text-xs">😂 Funny Feed</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
