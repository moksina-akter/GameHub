import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import gamesData from "../data/games.json";
import { AuthContext } from "../contexts/AuthContext";

const GameDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [game, setGame] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      const foundGame = gamesData.find((g) => g.id === id);
      setGame(foundGame);
    }
  }, [id, user, navigate]);

  if (!game) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <title>Games-Details</title>

      <p className="text-gray-400 mb-4">
        Home / Games / <span className="text-white">{game.title}</span>
      </p>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
          <img
            src={game.coverPhoto}
            alt={game.title}
            className="rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="md:w-2/3 text-white">
          <h1 className="text-3xl font-bold mb-4">{game.title}</h1>
          <p className="text-gray-300 mb-2">
            <span className="font-semibold">Category:</span> {game.category}
          </p>
          <p className="text-gray-300 mb-2">
            <span className="font-semibold">Developer:</span> {game.developer}
          </p>
          <p className="text-gray-300 mb-2">
            <span className="font-semibold">Rating:</span> {game.ratings} ⭐
          </p>

          <p className="text-gray-300 my-4">{game.description}</p>

          <a
            href={game.downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-300"
          >
            Download Game
          </a>
        </div>
      </div>
    </div>
  );
};

export default GameDetails;
