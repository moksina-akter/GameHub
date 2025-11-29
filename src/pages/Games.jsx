import { Link, useLoaderData } from "react-router";
import ratings from "../assets/icon-ratings.png";

const Games = () => {
  const games = useLoaderData() || [];

  return (
    <section className="my-10 px-4">
      <title>Games</title>
      <h2 className="text-4xl font-bold text-center mb-6 text-purple-900">
        All Games({games.length})
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {games.map((game) => (
          <div
            key={game.id}
            className="card bg-base-100 shadow-lg hover:scale-105 transition"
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
              <div className="flex">
                <p className="text-lg text-gray-500">{game.developer}</p>

                <div className="flex gap-2 items-center bg-[#efd8ed] rounded px-3 py-1">
                  <img className="h-5 w-5 object-cover" src={ratings} alt="" />
                  <p className="text-[#6b3566]">{game.ratings}</p>
                </div>
              </div>
              <Link
                to={`/game-details/${game.id}`}
                state={{ games }}
                className="btn bg-[#693382] text-[#efd8ed]"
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
