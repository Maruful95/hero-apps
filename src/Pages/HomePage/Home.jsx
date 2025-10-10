import React, { use } from "react";
import Banner from "../HomePage/Banner";
import Hero from "./Hero";
import TrendingApps from "./TrendingApps";
import { useLoaderData, useNavigation } from "react-router-dom";
import Spinner from "../../Components/Spinner";

const Home = () => {
  const appJsonData = useLoaderData();
  const navigation = useNavigation();
  const loading = navigation.state === "loading";

  return (
    <div>
      <Banner></Banner>
      <Hero></Hero>
      {loading ? (
        <Spinner></Spinner>
      ) : (
        <TrendingApps appJsonData={appJsonData}></TrendingApps>
      )}
    </div>
  );
};

export default Home;
