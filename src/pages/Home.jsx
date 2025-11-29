import React from "react";
import Banner from "../Components/Banner";
import Welcome from "../Components/Welcome";
import { useLoaderData } from "react-router";
import PopularGames from "../Components/PopularGames";
import Newsletter from "../Components/NewsLetter";

const Home = () => {
  const games = useLoaderData();
  return (
    <div>
      <title>Home</title>
      <Welcome />
      <Banner />
      <PopularGames games={games} />
      <Newsletter />
    </div>
  );
};

export default Home;
