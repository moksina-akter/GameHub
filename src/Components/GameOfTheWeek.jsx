// import React, { useState } from "react";

// const GameOfTheWeek = () => {
//   const [votes, setVotes] = useState({ like: 62, dislike: 4 });

//   return (
//     <div className=" mx-auto p-6 my-10 bg-white shadow-xl rounded-2xl">
//       <h2 className="text-3xl font-bold text-center mb-6 text-purple-700">
//         🎮 Game of The Week
//       </h2>

//       <div className="flex flex-col md:flex-row items-center gap-6">
//         <img
//           src="https://i.ibb.co.com/k6XSckHs/wallpapersden-com-hollow-knight-art-3840x2160.jpg"
//           className="w-72 h-48 object-cover rounded-xl shadow-md"
//         />

//         <div className="flex-1">
//           <h3 className="text-xl font-bold">Hollow Knight</h3>
//           <p className="text-gray-600 mt-2">
//             A beautifully hand-drawn Metroidvania adventure through a ruined
//             insect kingdom.
//           </p>

//           <div className="flex items-center gap-4 mt-4">
//             <button
//               onClick={() => setVotes({ ...votes, like: votes.like + 1 })}
//               className="px-4 py-2 bg-green-500 text-white rounded-lg shadow"
//             >
//               👍 Like ({votes.like})
//             </button>

//             <button
//               onClick={() => setVotes({ ...votes, dislike: votes.dislike + 1 })}
//               className="px-4 py-2 bg-red-500 text-white rounded-lg shadow"
//             >
//               👎 Dislike ({votes.dislike})
//             </button>
//           </div>
//         </div>
//       </div>

//       <p className="text-center mt-4 text-gray-500">
//         Vote to support your favorite game!
//       </p>
//     </div>
//   );
// };

// export default GameOfTheWeek;
import React, { useState } from "react";

const GameOfTheWeek = () => {
  const [votes, setVotes] = useState({ like: 11, dislike: 2 });

  const game = {
    title: "Hollow Knight",
    description:
      "A beautifully hand-drawn Metroidvania adventure through a ruined insect kingdom. Explore vast interconnected worlds, encounter challenging enemies, and uncover hidden secrets in this critically acclaimed game.",
    cover:
      "https://i.ibb.co/k6XSckHs/wallpapersden-com-hollow-knight-art-3840x2160.jpg",
    genre: "Metroidvania",
    release: "Feb 24, 2017",
    rating: "9.5/10",
  };

  return (
    <section className=" mx-auto px-4 pb-12">
      <h1
        className="text-3xl font-bold mt-6 text-center text-gray-600
 mb-6"
      >
        Games Release
      </h1>
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 shadow-xl rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8">
        {/* Game Cover */}
        <img
          src={game.cover}
          alt={game.title}
          className="w-full md:w-80 h-52 md:h-64 object-cover rounded-2xl shadow-lg"
        />
        {/* Game Info */}
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-3">
            🎮 {game.title}
          </h2>
          <p className="text-gray-700 mb-3">{game.description}</p>

          {/* Game Metadata */}
          <div className="flex flex-wrap gap-4 mb-4">
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">
              Genre: {game.genre}
            </span>
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">
              Release: {game.release}
            </span>
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">
              Rating: {game.rating}
            </span>
          </div>

          {/* Votes */}
          <div className="flex items-center gap-4 mt-2 flex-wrap">
            <button
              onClick={() => setVotes({ ...votes, like: votes.like + 1 })}
              className="px-5 py-2 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-600 transition"
            >
              👍 Like ({votes.like})
            </button>

            <button
              onClick={() => setVotes({ ...votes, dislike: votes.dislike + 1 })}
              className="px-5 py-2 bg-red-500 text-white font-semibold rounded-lg shadow hover:bg-red-600 transition"
            >
              👎 Dislike ({votes.dislike})
            </button>
          </div>

          <p className="text-gray-500 mt-3 text-sm md:text-base">
            Vote to support your favorite game and see which game dominates this
            week!
          </p>
        </div>
      </div>
    </section>
  );
};

export default GameOfTheWeek;
