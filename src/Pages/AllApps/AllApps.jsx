import React, { useState } from "react";
import AppCard from "../AppCard";
import { useLoaderData } from "react-router";
import { useNavigation } from "react-router-dom";
import Spinner from "../../Components/Spinner";

const AllApps = () => {
  const appJsonData = useLoaderData();
  const navigation = useNavigation();
  const loading = navigation.state === "loading";

  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setSearchLoading(true);

    setTimeout(() => {
      setSearchLoading(false);
    }, 150);
  };

  const filteredApps = appJsonData.filter((app) =>
    app.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-10 sm:mt-20 max-w-11/12 mx-auto ">
      <div className="text-center">
        <h2 className="mb-2 sm:mb-4 text-3xl sm:text-5xl font-bold text-[#001931]">
          Our All Applications
        </h2>
        <p className="text-base sm:text-xl font-normal text-[#627382]">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="mt-5 sm:mt-10">
        <div className="flex items-center justify-between mb-2 sm:mb-4">
          <h2 className="text-sm sm:text-2xl font-semibold text-[#001931]">
            ({filteredApps.length}) Apps Found
          </h2>
          <label className="input bg-transparent max-sm:w-[45%]">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              placeholder="Search Apps"
              value={search}
              onChange={handleSearch}
            />
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-sm:px-[3%]">
          {searchLoading ? (
            <Spinner></Spinner>
          ) : filteredApps.length > 0 ? (
            filteredApps.map((app) => <AppCard key={app.id} app={app} />)
          ) : (
            <div className="text-center col-span-4">
              <p className="text-center text-[#627382] text-lg mt-10">
                No apps found.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllApps;
