// import React from "react";

// const list = [
//   { rank: 1, name: "Valorant", players: "2.3M", trend: "up" },
//   { rank: 2, name: "Minecraft", players: "1.8M", trend: "down" },
//   { rank: 3, name: "Fortnite", players: "1.2M", trend: "up" },
// ];

// const MostPlayed = () => {
//   return (
//     <div className="max-w-3xl mx-auto p-6 my-10">
//       <h2 className="text-3xl font-bold text-purple-700 text-center mb-6">
//         🏆 Most Played This Month
//       </h2>

//       <div className="bg-white shadow-xl rounded-xl p-6">
//         {list.map((game) => (
//           <div
//             key={game.rank}
//             className="flex justify-between items-center border-b py-3"
//           >
//             <span className="font-bold text-lg">
//               #{game.rank} {game.name}
//             </span>

//             <span className="text-gray-600">{game.players} players</span>

//             <span
//               className={
//                 game.trend === "up" ? "text-green-500" : "text-red-500"
//               }
//             >
//               {game.trend === "up" ? "🔺" : "🔻"}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MostPlayed;
// import React from "react";
// import { motion } from "framer-motion";

// const list = [
//   {
//     rank: 1,
//     name: "Valorant",
//     players: "2.3M",
//     trend: "up",
//     growth: "5.2%",
//     peak: "8PM",
//     genre: "FPS",
//   },
//   {
//     rank: 2,
//     name: "Minecraft",
//     players: "1.8M",
//     trend: "down",
//     growth: "-2.1%",
//     peak: "7PM",
//     genre: "Sandbox",
//   },
//   {
//     rank: 3,
//     name: "Fortnite",
//     players: "1.2M",
//     trend: "up",
//     growth: "3.8%",
//     peak: "9PM",
//     genre: "Battle Royale",
//   },
// ];

// const MostPlayed = () => {
//   return (
//     <section className="max-w-5xl mx-auto px-4 py-16">
//       <motion.h2
//         className="text-3xl md:text-4xl font-bold text-purple-700 text-center mb-10"
//         initial={{ y: -50, opacity: 0 }}
//         whileInView={{ y: 0, opacity: 1 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.8 }}
//       >
//         🏆 Most Played This Month
//       </motion.h2>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {list.map((game) => (
//           <motion.div
//             key={game.rank}
//             className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:scale-105 transition-transform duration-300"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5, delay: game.rank * 0.1 }}
//           >
//             <div className="flex items-center justify-between mb-4">
//               <span className="font-bold text-xl text-purple-800">
//                 #{game.rank} {game.name}
//               </span>
//               <span
//                 className={
//                   game.trend === "up"
//                     ? "text-green-500 text-2xl"
//                     : "text-red-500 text-2xl"
//                 }
//               >
//                 {game.trend === "up" ? "🔺" : "🔻"}
//               </span>
//             </div>

//             <div className="flex flex-col gap-2 text-gray-700">
//               <p>
//                 <span className="font-semibold text-gray-800">Players:</span>{" "}
//                 {game.players}
//               </p>
//               <p>
//                 <span className="font-semibold text-gray-800">Growth:</span>{" "}
//                 {game.growth}
//               </p>
//               <p>
//                 <span className="font-semibold text-gray-800">Peak Hour:</span>{" "}
//                 {game.peak}
//               </p>
//               <p>
//                 <span className="font-semibold text-gray-800">Genre:</span>{" "}
//                 {game.genre}
//               </p>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default MostPlayed;
import React from "react";

const gamesList = [
  {
    rank: 1,
    name: "Valorant",
    players: "2.3M",
    trend: "up",
    icon: "https://img.icons8.com/color/96/valorant.png",
    genre: "FPS",
  },
  {
    rank: 2,
    name: "Minecraft",
    players: "1.8M",
    trend: "down",
    icon: "https://cdn-icons-png.flaticon.com/512/163/163812.png",
    genre: "Sandbox",
  },
  {
    rank: 3,
    name: "Fortnite",
    players: "1.2M",
    trend: "up",
    icon: "https://img.icons8.com/color/96/fortnite.png",
    genre: "Battle Royale",
  },
  {
    rank: 4,
    name: "Among Us",
    players: "900K",
    trend: "up",
    icon: "https://img.icons8.com/color/96/among-us.png",
    genre: "Party",
  },
  {
    rank: 5,
    name: "GTA V",
    players: "850K",
    trend: "down",
    icon: "https://img.icons8.com/emoji/96/000000/video-game-emoji.png",
    genre: "Action",
  },
];

const MostPlayed = () => {
  return (
    <section className=" mx-auto px-4 pb-16">
      <h2
        className="text-3xl font-bold mt-6 text-center text-gray-600
 mb-6"
      >
        Most Played This Month
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        {gamesList.map((game) => (
          <div
            key={game.rank}
            className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition-transform duration-300"
          >
            {/* Game Icon */}
            <img
              src={game.icon}
              alt={game.name}
              className="w-16 h-16 mb-3 object-contain"
            />

            {/* Rank & Name */}
            <h3 className="font-bold text-lg text-purple-800 mb-2">
              #{game.rank} {game.name}
            </h3>

            {/* Players & Genre */}
            <p className="text-gray-600 mb-1">{game.players} players</p>
            <p className="text-gray-500 mb-2">{game.genre}</p>

            {/* Trend */}
            <span
              className={
                game.trend === "up" ? "text-green-500" : "text-red-500"
              }
            >
              {game.trend === "up" ? "🔺 Growing" : "🔻 Declining"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MostPlayed;
