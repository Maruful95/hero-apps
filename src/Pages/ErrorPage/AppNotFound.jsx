import React from "react";
import AppNotFoundImg from "../../assets/App-Error.png";
import { useNavigate } from "react-router-dom";

const AppNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-10 px-20 flex flex-col items-center gap-4">
      <img className="w-[400px] my-10" src={AppNotFoundImg} alt="" />
      <h2 className="font-semibold text-5xl">OOPS!! APP NOT FOUND</h2>
      <p className="text-[20px] font-normal text-[#627382]">
        The App you are requesting is not found on our system. please try
        another apps
      </p>
      <button
        onClick={() => {
          navigate("/Apps");
        }}
        className="bg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-sm px-6 py-3 flex items-center gap-2.5 hover:from-[#5526c2] hover:to-[#8a56d3] text-base font-semibold text-white"
      >
        Go Back!
      </button>
    </div>
  );
};

export default AppNotFound;
