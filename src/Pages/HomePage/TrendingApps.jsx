import React from "react";
import AppCard from "../AppCard";
import { NavLink } from "react-router-dom";

const TrendingApps = ({ appJsonData }) => {
  return (
    <div className="mt-12 sm:mt-20 max-w-11/12 mx-auto">
      <div className="text-center">
        <h2 className="mb-2 sm:mb-4 text-3xl sm:text-5xl font-bold text-[#001931]">
          Trending Apps
        </h2>
        <p className="mb-5 sm:mb-10 text-base sm:text-xl font-normal text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-sm:mx-[3%]">
        {appJsonData.slice(0, 8).map((app) => (
          <AppCard key={app.id} app={app}></AppCard>
        ))}
      </div>
      <div className="mt-5 sm:mt-10 text-center">
        <NavLink
          onClick={() => window.scrollTo(0, 0)}
          to="/Apps"
          className="font-semibold text-base text-white bg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-sm px-7 py-3 hover:from-[#5526c2] hover:to-[#8a56d3]"
        >
          Show All
        </NavLink>
      </div>
    </div>
  );
};

export default TrendingApps;
