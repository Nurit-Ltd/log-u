'use client';

import Image from "next/image";
import BannerLogo from "../../../../public/BannerLogo.png";

const HeroSection = () => {
  return (
    <section className="py-32 mt-20">
    <div className="container_fluid">
      <div className=" flex lg:flex-row flex-col items-center justify-start gap-16">

        <div className="  text-white">
          <h1 className="text-[56px] lg:text-[80px] font-normal leading-[100%]">
            From Vision to Reality, <br />
            <span className="gradient-text ">
              We Make It Happen
            </span>
          </h1>
          <p className="mt-4 text-[#F0F7FEB8] text-[21px] leading-[150%] w-full  lg:max-w-[700px]">
            You have the idea. We have the expertise. At <strong className="text-white font-bold">Log-U</strong>, we build and scale
            <strong className="text-white font-bold"> high-performance tech teams </strong > and deliver <strong className="text-white font-bold">turnkey software solutions</strong>
             that move your business forward.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 ">
            <button className="px-6 py-3 w-[256px] bg-[#F0F7FE]] text-black font-medium rounded-full flex items-center bg-gray-200 transition">
              SCALE YOUR TEAM →
            </button>
            <button className="px-6 py-3 w-[256px] bg-gray-800 text-white font-medium rounded-full flex items-center hover:bg-gray-700 transition">
              BUILD YOUR TECH →
            </button>
          </div>
        </div>

        <div className="hidden lg:block">
          <Image 
            src={BannerLogo} 
            alt="" 
            width={600}
            height={400}
          />
        </div>
      </div>
    </div>
  </section>
  );
};

export default HeroSection;
