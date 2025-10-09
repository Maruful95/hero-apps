import React from "react";
import playStoreImg from "../../assets/play-store.png"
import appStoreImg from "../../assets/app-store.png"

const Banner = () => {
  return (
    <div className="text-center mt-20">
          <h1 className="font-bold text-7xl mb-4">We Build<br /><span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">Productive </span>Apps</h1>
          <p className="font-normal text-[20px] text-[#627382] mb-10">At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
          <div className="flex items-center justify-center gap-4">
              <a target="_blank" className="hover:bg-gray-300 flex items-center gap-2.5 px-6 py-3 border-1 border-gray-300 rounded-sm" href="https://play.google.com/store/games?hl=en"><img className="w-8 h-8" src={playStoreImg} alt="" /><h3 className="text-[20px] font-semibold">Google Play</h3></a>
              <a target="_blank" className="hover:bg-gray-300 flex items-center gap-2.5 px-6 py-3 border-1 border-gray-300 rounded-sm" href="https://www.apple.com/app-store/"><img className="w-8 h-8" src={appStoreImg} alt="" /><h3 className="text-[20px] font-semibold">App Store</h3></a>
          </div>
    </div>
  );
};

export default Banner;
