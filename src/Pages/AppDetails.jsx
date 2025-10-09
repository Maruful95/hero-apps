import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import downloadImg from "../assets/icon-downloads.png";
import ratingImg from "../assets/icon-ratings.png";
import reviewImg from "../assets/icon-review.png";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const AppDetails = () => {
  const { id } = useParams();
  const appData = useLoaderData();
  const app = appData.find((app) => app.id === parseInt(id));

  const {
    image,
    title,
    companyName,
    description,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
  } = app;

  return (
    <div className="max-w-11/12 mx-auto mt-20">
      <div className="flex flex-col sm:flex-row items-center gap-10 mb-[30px]">
        <img
          className="h-[250px] w-[350px] sm:h-[350px] sm:w-[450px] shadow-md"
          src={image}
          alt=""
        />
        <div className="w-full">
          <div>
            <h2 className="mb-1 sm:mb-2 text-2xl sm:text-[32px] font-bold text-[#001931]">
              {title}
            </h2>
            <p className="mb-[30px] font-normal text-xl text-[#627382]">
              Developed by{" "}
              <span className="font-semibold text-xl bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-transparent bg-clip-text">
                {companyName}
              </span>
            </p>
          </div>
          <div className="flex items-center py-4 sm:py-[30px] gap-7 sm:gap-15 border-t-2 border-gray-300">
            <div>
              <img
                className="size-5 sm:size-10 mb-1 sm:mb-2"
                src={downloadImg}
                alt=""
              />
              <p className="font-normal text-sm sm:text-base text-[#001931]">
                Downloads
              </p>
              <h2 className="font-extrabold text-3xl sm:text-[40px] text-[#001931]">
                {downloads} M
              </h2>
            </div>
            <div>
              <img
                className="size-5 sm:size-10 mb-1 sm:mb-2"
                src={ratingImg}
                alt=""
              />
              <p className="font-normal text-sm sm:text-base text-[#001931]">
                Average Ratings
              </p>
              <h2 className="font-extrabold text-3xl sm:text-[40px] text-[#001931]">
                {ratingAvg}
              </h2>
            </div>
            <div>
              <img
                className="size-5 sm:size-10 mb-1 sm:mb-2"
                src={reviewImg}
                alt=""
              />
              <p className="font-normal text-sm sm:text-base text-[#001931]">
                Total Reviews
              </p>
              <h2 className="font-extrabold text-3xl sm:text-[40px] text-[#001931]">
                {reviews} K
              </h2>
            </div>
          </div>
          <div className="max-sm:text-center">
            <button className="hover:bg-[#00a672] hover:scale-[1.02] transition-transform bg-[#00D390] rounded-sm px-5 py-2 font-semibold text-xl text-white">
              Install Now ({size} MB)
            </button>
          </div>
        </div>
      </div>
      <div className="w-full py-[30px] border-y-2 border-gray-300">
        <h2 className="mb-4 font-semibold text-2xl text-[#001931]">Ratings</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart layout="vertical" data={ratings} margin={{ left: 0 }}>
            <XAxis
              dataKey={"count"}
              type="number"
              stroke=""
              domain={[0, "dataMax"]}
              height={50}
              tick={{
                fill: "#627382",
                fontSize: 18,
                fontWeight: "regular",
                dy: 10,
              }}
            ></XAxis>
            <YAxis
              dataKey={"name"}
              type="category"
              width={80}
              stroke=""
              reversed
              tick={{
                fill: "#627382",
                fontSize: 18,
                fontWeight: "regular",
                dx: -22,
              }}
            ></YAxis>
            <Tooltip></Tooltip>
            <Bar dataKey={"count"} fill="#FF8811" barSize={32}></Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-10">
        <h2 className="mb-6 font-semibold text-2xl text-[#001931] ">
          Description
        </h2>
        {description.split("\n").map((line) => (
          <p className="font-normal text-base sm:text-xl text-[#627382] mb-8">{line}</p>
        ))}
      </div>
    </div>
  );
};

export default AppDetails;
