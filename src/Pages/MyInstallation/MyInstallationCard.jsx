import React from "react";
import downloadImg from "../../assets/icon-downloads.png";
import ratingImg from "../../assets/icon-ratings.png";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const MyInstallationCard = ({ app, handleUninstall }) => {
  return (
    <div className="flex items-center justify-between p-2 sm:p-4 bg-white mb-4 rounded-md">
      <div className="flex items-center gap-2 sm:gap-4">
        <img
          className="h-10 w-15 sm:h-20 sm:w-25 rounded-lg"
          src={app.image}
          alt=""
        />
        <div>
          <h2 className="mb-2 sm:mb-4 font-medium text-sm sm:text-xl text-[#001931]">
            {app.title}
          </h2>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1 ">
              <img className="size-2 sm:size-4" src={downloadImg} alt="" />
              <h2 className="font-medium text-xs sm:text-base text-[#00D390]">
                {app.downloads} M
              </h2>
            </div>
            <div className="flex items-center gap-1 ">
              <img className="size-2 sm:size-4" src={ratingImg} alt="" />
              <h2 className="font-medium text-xs sm:text-base text-[#FF8811]">
                {app.ratingAvg}
              </h2>
            </div>
            <div className="flex items-center gap-1 ">
              <h2 className="font-medium text-xs sm:text-base text-[#627382]">
                {app.size} MB
              </h2>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={() => {
          MySwal.fire({
            title: "App Unnstalled!",
            text: `${app.title} has been successfully uninstalled.`,
            icon: "success",
            confirmButtonColor: "#00D390",
          });
          handleUninstall(app.id);
        }}
        className="transition-transform  rounded-sm px-3 py-1 sm:px-5 sm:py-2 font-semibold text-xs sm:text-base text-white hover:bg-[#00a672] hover:scale-[1.02] bg-[#00D390]"
      >
        Uninstall
      </button>
    </div>
  );
};

export default MyInstallationCard;
