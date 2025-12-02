// import { Link, useLoaderData } from "react-router";
// import ratings from "../assets/icon-ratings.png";

// const Games = () => {
//   const games = useLoaderData() || [];

//   return (
//     <section className="my-10 px-4">
//       <title>Games</title>
//       <h2 className="text-4xl font-bold text-center mb-6 text-purple-900">
//         All Games({games.length})
//       </h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//         {games.map((game) => (
//           <div
//             key={game.id}
//             className="card bg-base-100 shadow-lg hover:scale-105 transition"
//           >
//             <figure>
//               <img
//                 src={game.coverPhoto}
//                 alt={game.title}
//                 className="h-56 w-full object-cover rounded-t-xl"
//               />
//             </figure>
//             <div className="card-body">
//               <h3 className="card-title text-xl text-purple-900">
//                 {game.title}
//               </h3>
//               <div className="flex">
//                 <p className="text-lg text-gray-500">{game.developer}</p>

//                 <div className="flex gap-2 items-center bg-[#efd8ed] rounded px-3 py-1">
//                   <img className="h-5 w-5 object-cover" src={ratings} alt="" />
//                   <p className="text-[#6b3566]">{game.ratings}</p>
//                 </div>
//               </div>
//               <Link
//                 to={`/game-details/${game.id}`}
//                 state={{ games }}
//                 className="btn bg-[#693382] text-[#efd8ed]"
//               >
//                 View Details
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Games;
import { Link, useLoaderData } from "react-router";
import { useState } from "react";
import ratings from "../assets/icon-ratings.png";

const Games = () => {
  const games = useLoaderData() || [];

  // State for sorting & filtering
  const [sortOrder, setSortOrder] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  // Unique category list
  const categories = [...new Set(games.map((g) => g.category))];

  // Filtering
  const filteredGames =
    filterCategory === "all"
      ? games
      : games.filter((g) => g.category === filterCategory);

  // Sorting
  const sortedGames = [...filteredGames].sort((a, b) => {
    if (sortOrder === "rating-asc") return a.ratings - b.ratings;
    if (sortOrder === "rating-desc") return b.ratings - a.ratings;
    if (sortOrder === "title-asc") return a.title.localeCompare(b.title);
    if (sortOrder === "title-desc") return b.title.localeCompare(a.title);
    return 0;
  });

  return (
    <section className="my-10 px-4">
      <title>Games</title>

      <h2
        className="text-3xl font-bold mt-6 text-center text-gray-600
 mb-6"
      >
        All Games ({sortedGames.length})
      </h2>

      {/* SORT + FILTER BOX */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        {/* Filter */}
        <select
          onChange={(e) => setFilterCategory(e.target.value)}
          className="select select-bordered w-full md:w-60"
        >
          <option value="all">All Categories</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Sort */}
        <select
          onChange={(e) => setSortOrder(e.target.value)}
          className="select select-bordered w-full md:w-60"
        >
          <option value="">Sort By</option>
          <option value="rating-desc">Rating: High → Low</option>
          <option value="rating-asc">Rating: Low → High</option>
          <option value="title-asc">Title: A → Z</option>
          <option value="title-desc">Title: Z → A</option>
        </select>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {sortedGames.map((game) => (
          <div
            key={game.id}
            className="card bg-base-100 shadow-lg hover:scale-105 transition rounded-xl"
          >
            <figure>
              <img
                src={game.coverPhoto}
                alt={game.title}
                className="h-56 w-full object-cover rounded-t-xl"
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
                  <p className="text-[#6b3566]">{game.ratings}</p>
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
          </div>
        ))}
      </div>
    </section>
  );
};

export default Games;
