import React from "react";
import heroImg from "../../assets/hero.png";

const Hero = () => {
  return (
    <div className="mt-10">
      <img className="mx-auto w-[65%]" src={heroImg} alt="" />
      <div className="py-8 sm:py-20 bg-gradient-to-r from-[#5d2ad2] to-[#9e62f2d6] text-center">
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-5 sm:mb-10">
          Trusted by Millions, <br className="hidden max-sm:block" /> Built for
          You
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 px-[10%]">
          <div className="backdrop-blur-md bg-gradient-to-r from-[#f6454a] to-[#ff9e84] border border-white/10 rounded-2xl p-3 sm:p-6 text-[#0e013f] shadow-lg hover:scale-[1.03] transition-transform">
            <h3 className="font-normal text-sm sm:text-base mb-2 sm:mb-4">
              Total Downloads
            </h3>
            <h1 className="text-4xl sm:text-6xl font-extrabold mb-2 sm:mb-4">
              29.6M
            </h1>
            <p className="font-normal text-sm sm:text-base">
              21% more than last month
            </p>
          </div>
          <div className="backdrop-blur-md bg-gradient-to-r from-[#85d030] to-[#aff65f] border border-white/10 rounded-2xl p-3 sm:p-6 text-[#1702ff] shadow-lg hover:scale-[1.03] transition-transform">
            <h3 className="font-normal text-sm sm:text-base mb-2 sm:mb-4">
              Total Reviews
            </h3>
            <h1 className="text-4xl sm:text-6xl font-extrabold mb-2 sm:mb-4">
              906K
            </h1>
            <p className="font-normal text-sm sm:text-base">
              46% more than last month
            </p>
          </div>
          <div className="backdrop-blur-md bg-gradient-to-r from-[#b174f2] to-[#9dbff9] border border-white/10 rounded-2xl p-3 sm:p-6 text-[#040331] shadow-lg hover:scale-[1.03] transition-transform">
            <h3 className="font-normal text-sm sm:text-base mb-2 sm:mb-4">
              Active Apps
            </h3>
            <h1 className="text-4xl sm:text-6xl font-extrabold mb-2 sm:mb-4">
              132+
            </h1>
            <p className="font-normal text-sm sm:text-base">
              31 more will Launch
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
