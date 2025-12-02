// import { motion } from "framer-motion";
// import ratings from "../assets/icon-ratings.png";
// import logo from "../assets/games-logo-removebg-preview.png";
// import { Link } from "react-router";

// const PopularGames = ({ games }) => {
//   const topGames = [...games].sort((a, b) => b.ratings - a.ratings).slice(0, 3);

//   const scrollGames = [...topGames, ...topGames];

//   return (
//     <section className="mb-12 mt-5 px-4">
//       <div className="flex items-center justify-center mb-6">
//         <img className="h-20 w-20 object-cover" src={logo} alt="" />
//         <h2 className="text-4xl font-bold text-center text-purple-900 ">
//           Popular Games
//         </h2>
//       </div>

//       <div className="overflow-hidden relative w-full">
//         <motion.div
//           className="flex"
//           animate={{ x: ["0%", "-50%"] }}
//           transition={{
//             repeat: Infinity,
//             repeatType: "loop",
//             duration: 15,
//             ease: "linear",
//           }}
//         >
//           {scrollGames.map((game, index) => (
//             <div
//               key={index}
//               className="card bg-base-100 shadow-md rounded-xl mx-2 flex-none
//                 w-10/12 sm:w-6/12 md:w-4/12 lg:w-1/3"
//             >
//               <figure>
//                 <img
//                   src={game.coverPhoto}
//                   alt={game.title}
//                   className="h-48 w-full object-cover rounded-t-xl"
//                 />
//               </figure>
//               <div className="card-body">
//                 <h3 className="card-title text-xl text-purple-900">
//                   {game.title}
//                 </h3>
//                 <div className="flex justify-between items-center">
//                   <p className="text-lg text-gray-500">{game.developer}</p>
//                   <div className="flex gap-2 items-center bg-[#efd8ed] rounded px-3 py-1">
//                     <img
//                       className="h-5 w-5 object-cover"
//                       src={ratings}
//                       alt=""
//                     />
//                     <p className="text-[#6b3566]">{game.ratings}</p>
//                   </div>
//                 </div>
//                 <Link
//                   to={`/game-details/${game.id}`}
//                   state={{ games }}
//                   className="btn bg-[#693382] text-[#efd8ed] mt-3"
//                 >
//                   View Details
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default PopularGames;
//---------------------------------------
// import { motion } from "framer-motion";
// import ratings from "../assets/icon-ratings.png";
// import logo from "../assets/games-logo-removebg-preview.png";
// import { Link } from "react-router";

// const PopularGames = ({ games }) => {
//   const topGames = [...games].sort((a, b) => b.ratings - a.ratings).slice(0, 4);
//   const scrollGames = [...topGames, ...topGames];

//   return (
//     <section className="mb-12 mt-5 px-4">
//       <div className="flex items-center justify-center mb-6 gap-3">
//         <img className="h-16 w-16 object-cover" src={logo} alt="" />
//         <h2 className="text-4xl font-bold text-center text-purple-900">
//           Popular Games
//         </h2>
//       </div>

//       {/* GRID SYSTEM */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//         {scrollGames.map((game, index) => (
//           <motion.div
//             key={index}
//             className="card bg-base-100 shadow-lg rounded-xl"
//             whileHover={{ scale: 1.03 }}
//             transition={{ type: "spring", stiffness: 200 }}
//           >
//             <figure>
//               <img
//                 src={game.coverPhoto}
//                 alt={game.title}
//                 className="h-48 w-full object-cover rounded-t-xl"
//               />
//             </figure>

//             <div className="card-body">
//               <h3 className="card-title text-xl text-purple-900">
//                 {game.title}
//               </h3>

//               <div className="flex justify-between items-center">
//                 <p className="text-lg text-gray-500">{game.developer}</p>
//                 <div className="flex gap-2 items-center bg-[#efd8ed] rounded px-3 py-1">
//                   <img className="h-5 w-5" src={ratings} alt="" />
//                   <p className="text-[#6b3566] font-medium">{game.ratings}</p>
//                 </div>
//               </div>

//               <Link
//                 to={`/game-details/${game.id}`}
//                 state={{ games }}
//                 className="btn bg-[#693382] text-[#efd8ed] mt-3"
//               >
//                 View Details
//               </Link>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default PopularGames;
////////////////////////import { motion } from "framer-motion";
import ratings from "../assets/icon-ratings.png";
// import logo from "../assets/games-logo-removebg-preview.png";
import { Link } from "react-router";
import { motion } from "framer-motion";

const PopularGames = ({ games }) => {
  const topGames = [...games].sort((a, b) => b.ratings - a.ratings).slice(0, 8);

  return (
    <section className="mb-12 mt-5 px-4">
      <div className="flex items-center justify-center mb-6 gap-3">
        {/* <img className="h-16 w-16 object-cover" src={logo} alt="" /> */}
        <h2
          className="text-3xl font-bold mt-6 text-center text-gray-600
 mb-6"
        >
          Popular Games
        </h2>
      </div>

      {/* GRID SYSTEM */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {topGames.map((game, index) => (
          <motion.div
            key={game.id}
            className="card bg-base-100 shadow-lg rounded-xl"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: index * 0.15,
              type: "spring",
              stiffness: 120,
            }}
            whileHover={{ scale: 1.03 }}
          >
            <figure>
              <img
                src={game.coverPhoto}
                alt={game.title}
                className="h-48 w-full object-cover rounded-t-xl"
              />
            </figure>

            <div className="card-body">
              <h3 className="card-title text-xl text-purple-900">
                {game.title}
              </h3>

              <div className="flex justify-between items-center">
                <p className="text-lg text-gray-500">{game.developer}</p>
                <div className="flex gap-2 items-center bg-[#efd8ed] rounded px-3 py-1">
                  <img className="h-5 w-5" src={ratings} alt="" />
                  <p className="text-[#6b3566] font-medium">{game.ratings}</p>
                </div>
              </div>

              <Link
                to={`/game-details/${game.id}`}
                state={{ games }}
                className="btn bg-[#693382] text-[#efd8ed] mt-3"
              >
                View Details
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PopularGames;
