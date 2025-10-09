import React from "react";
import downloadImg from "../assets/icon-downloads.png";
import ratingImg from "../assets/icon-ratings.png";
import { Link } from "react-router-dom";

const AppCard = ({ app }) => {
  const { image, id, title, downloads, ratingAvg } = app;

  return (
    <Link to={`/AppDetails/${id}`}>
      <div className="p-5 bg-white rounded-sm shadow-md hover:shadow-lg hover:scale-[1.03] transition-transform">
        <img
          className="bg-gray-100 rounded-lg mb-5 w-full mx-auto h-45"
          src={image}
          alt=""
        />
        <h2 className="font-medium text-xl text-[#001931] mb-5">{title}</h2>
        <div className="flex items-center justify-between">
          <h2 className="flex items-center rounded-sm px-2.5 py-1.5 gap-2 bg-[#F1F5E8] font-medium text-xl text-[#00D390]">
            <img className="w-4 h-4" src={downloadImg} alt="" />
            {downloads} M
          </h2>
          <h2 className="flex items-center rounded-sm px-2.5 py-1.5 gap-2 bg-[#FFF0E1] font-medium text-xl text-[#FF8811]">
            <img className="w-4 h-4" src={ratingImg} alt="" />
            {ratingAvg}
          </h2>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;
