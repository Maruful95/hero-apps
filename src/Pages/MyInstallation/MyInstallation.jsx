import React from "react";
import MyInstallationCard from "./MyInstallationCard";
import { useLoaderData } from "react-router-dom";
import { useState } from "react";


const MyInstallation = () => {
  const appData = useLoaderData();

  const installedAppId = JSON.parse(
    localStorage.getItem("installedAppList") || "[]"
  );
  const apps = appData.filter((app) =>
    installedAppId.includes(app.id.toString())
  );
  const [installedApps, setInstalledApps] = useState(apps);

  const handleUninstall = (id) => {
    const updatedIds = installedAppId.filter(
      (uninstalledId) => uninstalledId.toString() !== id.toString()
    );
    localStorage.setItem("installedAppList", JSON.stringify(updatedIds));
    setInstalledApps((prev) =>
      prev.filter((app) => app.id.toString() !== id.toString())
    );
  };

  const [sortOrder, setSortOrder] = useState("high");
  const sortedApps = [...installedApps].sort((a, b) => {
    if (sortOrder === "high") {
      return b.downloads - a.downloads;
    }
    if (sortOrder === "low") {
      return a.downloads - b.downloads;
    }
  });

  return (
    <div className="mt-20 max-w-11/12 mx-auto">
      <div className="mb-10 text-center">
        <h2 className="mb-1 sm:mb-4 font-bold text-3xl sm:text-5xl text-[#001931]">
          Your Installed Apps
        </h2>
        <p className="font-normal text-sm sm:text-xl text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg sm:text-2xl text-[#001931]">
            {sortedApps.length} Apps Found
          </h2>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn m-1 text-xs sm:text-base font-normal text-[#627382] px-4 py-4 rounded-sm bg-transparent border-2 border-gray-300"
            >
              Sort By Download ⬇️
            </div>
            <ul
              tabIndex={0}
              className="text-xs sm:text-base font-normal dropdown-content menu bg-gray-200 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <a onClick={() => setSortOrder("high")}>High - Low</a>
              </li>
              <li>
                <a onClick={() => setSortOrder("low")}>Low - High</a>
              </li>
            </ul>
          </div>
        </div>
        <div>
          {sortedApps.length > 0 ? (
            sortedApps.map((app) => (
              <MyInstallationCard
                key={app.id}
                app={app}
                handleUninstall={handleUninstall}
              />
            ))
          ) : (
            <p className="text-[#627382] text-lg text-center">
              No apps installed.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyInstallation;
