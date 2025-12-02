import React from "react";
import Banner from "../Components/Banner";
import { useLoaderData } from "react-router";
import PopularGames from "../Components/PopularGames";
import Newsletter from "../Components/NewsLetter";
import FeaturedDevelopers from "../Components/FeaturedDevelopers";
import GameOfTheWeek from "../Components/GameOfTheWeek";
import MostPlayed from "../Components/MostPlayed";
import MarqueeBanner from "../Components/MarqueeBaner";

const Home = () => {
  const games = useLoaderData();
  return (
    <div>
      <title>Home</title>
      <MarqueeBanner />
      <Banner />
      <PopularGames games={games} />
      <FeaturedDevelopers />

      <GameOfTheWeek />
      <MostPlayed />

      <h1
        className="text-3xl font-bold mt-6 text-center text-gray-600
 mb-6"
      >
        Newsletter
      </h1>
      <Newsletter />
    </div>
  );
};

export default Home;
