import React from "react";
import errorPageImg from "../../assets/error-404.png";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="px-20 flex flex-col items-center gap-4">
      <img className="w-[450px] my-10" src={errorPageImg} alt="" />
      <h2 className="font-semibold text-5xl">Oops, page not found!</h2>
      <p className="text-[20px] font-normal text-[#627382]">
        The page you are looking for is not available.
      </p>
      <button
        onClick={() => {navigate(-1)}}
        className="bg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-sm px-6 py-3 flex items-center gap-2.5 hover:from-[#5526c2] hover:to-[#8a56d3] text-base font-semibold text-white"
      >
        Go Back!
      </button>
    </div>
  );
};

export default ErrorPage;
