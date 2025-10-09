import React from "react";
import Banner from "../HomePage/Banner";
import Hero from "./Hero";
import TrendingApps from "./TrendingApps";
import { useLoaderData } from "react-router";

const Home = () => {
  const appJsonData = useLoaderData();

  return (
    <div>
      <Banner></Banner>
      <Hero></Hero>
      <TrendingApps appJsonData={appJsonData}></TrendingApps>
    </div>
  );
};

export default Home;
