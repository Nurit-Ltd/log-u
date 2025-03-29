"use client";

import Image from "next/image";
import { HiOutlineArrowRight } from "react-icons/hi2";

const HeroSection = () => {
  return (
    <section className="py-32 mt-20">
      <div className="container_fluid">
        <div className=" flex lg:flex-row flex-col items-center justify-start gap-x-16">
          <div className="text-white">
            <h1 className="text-[56px] sm:text-[56px] lg:text-[80px] font-normal leading-[100%] w-full lg:max-w-[822px]">
              From Vision to Reality,
              <span className="gradient-text ">We Make It Happen</span>
            </h1>
            <p className="mt-6 text-[#F0F7FEB8] text-[21px] leading-[150%] w-full  lg:max-w-[700px]">
              You have the idea. We have the expertise. At{" "}
              <strong className="text-white font-bold">Log-U</strong>, we build
              and scale
              <strong className="text-white font-bold">
                {" "}
                high-performance tech teams{" "}
              </strong>{" "}
              and deliver{" "}
              <strong className="text-white font-bold">
                turnkey software solutions
              </strong>
              that move your business forward.
            </p>

            {/* button part */}
            <div className="mt-8 flex flex-col sm:flex-row gap-x-4 ">
              <button className="group relative py-3 px-6 w-[256px] text-lg font-semibold bg-[#F0F7FE] hover:bg-[#030E21] hover:text-[#F0F7FE] text-[#030E21] border hover:border-[#F0F7FE] rounded-full flex items-center justify-between transition ease-in-out duration-300">
                SCALE YOUR TEAM
                <div className="relative w-6 h-6 overflow-hidden">
                  <HiOutlineArrowRight className="text-2xl absolute left-0 transition-transform duration-300 group-hover:translate-x-8  " />

                  <HiOutlineArrowRight className="text-2xl absolute -left-6 transition-transform duration-300 group-hover:translate-x-6  " />
                </div>
              </button>

              <button className="group relative py-3 px-6 w-[256px] text-lg font-semibold bg-[#3276DE05] text-[#F0F7FE] rounded-full flex items-center hover:bg-[#05142D] transition">
                SCALE YOUR TEAM
                <div className="relative w-6 h-6 overflow-hidden ml-6">
                  <HiOutlineArrowRight className="text-2xl absolute left-0 transition-transform duration-300 group-hover:translate-x-8  " />

                  <HiOutlineArrowRight className="text-2xl absolute -left-6 transition-transform duration-300 group-hover:translate-x-6  " />
                </div>
              </button>
            </div>
          </div>

          <div className="hidden lg:block">
            <Image
              src="/banner-logo.png"
              alt="banner-logo"
              width={677}
              height={683}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
