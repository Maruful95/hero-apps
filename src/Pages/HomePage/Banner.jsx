import React from "react";
import playStoreImg from "../../assets/play-store.png";
import appStoreImg from "../../assets/app-store.png";

const Banner = () => {
  return (
    <div className="text-center mt-10 sm:mt-20">
      <h1 className="font-bold text-2xl md:text-5xl  lg:text-7xl mb-4">
        We Build <br className="max-sm:hidden" />
        <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
          Productive{" "}
        </span>
        Apps
      </h1>
      <p className="font-normal text-base max-sm:px-8 sm:text-[20px] text-[#627382] mb-10">
        At HERO.IO , we craft innovative apps designed to make everyday life{" "}
        <br className="hidden md:block lg:hidden" /> simpler, smarter, and more
        exciting. <br className="max-lg:hidden" />
        Our goal is to turn your ideas into digital{" "}
        <br className="hidden md:block lg:hidden" /> experiences that truly make
        an impact.
      </p>
      <div className="flex max-sm:flex-col items-center justify-center gap-4">
        <a
          target="_blank"
          className="hover:bg-gray-300 flex items-center gap-2.5 px-3 py-1.5 sm:px-6 sm:py-3 border-1 border-gray-300 rounded-sm"
          href="https://play.google.com/store/games?hl=en"
        >
          <img className="w-5 h-5 sm:w-8 sm:h-8" src={playStoreImg} alt="" />
          <h3 className="text-base sm:text-xl font-semibold">Google Play</h3>
        </a>
        <a
          target="_blank"
          className="hover:bg-gray-300 flex items-center gap-4 sm:gap-2.5 px-4 py-1.5 sm:px-8 sm:py-3 border-1 border-gray-300 rounded-sm"
          href="https://www.apple.com/app-store/"
        >
          <img className="w-5 h-5 sm:w-9 sm:h-8" src={appStoreImg} alt="" />
          <h3 className="text-base sm:text-xl font-semibold">App Store</h3>
        </a>
      </div>
    </div>
  );
};

export default Banner;
