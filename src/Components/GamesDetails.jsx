import { useLocation, useParams } from "react-router";
import ratings from "../assets/icon-ratings.png";

const GamesDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const games = location.state?.games || [];
  const game = games.find((g) => g.id === id);

  if (!game)
    return (
      <div className="text-center mt-10 text-xl text-purple-600">
        Game not found!
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full md:w-1/3 rounded-lg shadow-lg object-cover"
        />
        <div className="flex flex-col justify-start md:w-2/3 gap-4">
          <h1 className="text-4xl font-bold text-purple-900">{game.title}</h1>
          <p className="text-gray-500">{game.developer}</p>
          <div className="flex items-center gap-2 mt-2 bg-[#efd8ed] rounded px-3 py-1 w-fit">
            <img src={ratings} alt="ratings" className="w-5 h-5" />
            <span className="text-[#6b3566]">{game.ratings}</span>
          </div>
          <p className="mt-4 text-gray-700">{game.description}</p>

          <a
            href={game.downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-6 py-2 bg-purple-800 text-[#efd8ed] rounded hover:bg-purple-900 inline-block w-fit text-center"
          >
            Download Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default GamesDetails;
