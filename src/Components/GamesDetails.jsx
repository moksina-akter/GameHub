import { useLoaderData } from "react-router";
import ratingsIcon from "../assets/icon-ratings.png";

const GamesDetails = () => {
  const game = useLoaderData();

  // const { id } = useParams();
  // const location = useLocation();
  // const games = location.state?.games || [];
  // const game = games.find((g) => g.id === id);

  // const game = games.find((g) => g.id === id);

  if (!game)
    return (
      <div className="text-center mt-10 text-xl text-purple-600">
        Game not found!
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex flex-col md:flex-row gap-6 ">
        {/* Cover Image */}
        <img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full md:w-2/5 rounded-lg shadow-lg object-cover"
        />

        {/* Game Info */}
        <div className="flex flex-col justify-start md:w-2/3 gap-4">
          <h1 className="text-3xl font-bold text-purple-900">
            Title: {game.title}
          </h1>
          <p className="text-gray-500">
            <strong>Developer: </strong> {game.developer}
          </p>

          <div className="flex items-center gap-2  bg-[#efd8ed] rounded ">
            <strong className=" text-gray-700"> Ratings: </strong>
            <img src={ratingsIcon} alt="ratings" className="w-5 h-5" />
            <span className="text-[#6b3566]"> {game.ratings}</span>
          </div>

          <p className=" text-gray-700">
            <strong>Description:</strong> {game.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <p>
              <strong>Release Year:</strong> {game.releaseYear}
            </p>
            <p>
              <strong>Platform:</strong> {game.platform.join(", ")}
            </p>
            <p>
              <strong>Size:</strong> {game.size}
            </p>
            <p>
              <strong>Multiplayer:</strong> {game.isMultiplayer ? "Yes" : "No"}
            </p>
            <p>
              <strong>Tags:</strong> {game.tags.join(", ")}
            </p>
            <p>
              <strong>Age Rating:</strong> {game.ageRating}
            </p>
            <p>
              <strong>Languages:</strong> {game.language.join(", ")}
            </p>
            <p>
              <strong>Mode:</strong> {game.mode}
            </p>
            <p>
              <strong>Engine:</strong> {game.engine}
            </p>
            <p>
              <strong>Achievements:</strong> {game.achievements ? "Yes" : "No"}
            </p>
            <p>
              <strong>DLC Available:</strong> {game.dlcAvailable ? "Yes" : "No"}
            </p>
          </div>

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
