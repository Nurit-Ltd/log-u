"use client";

import Image from "next/image";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi2";

const HeroSection = () => {
  return (
    <section className="py-6 1850:py-16 relative">
      <div className="container_fluid">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 xl:gap-16">
          <div className="text-white xl:col-span-1 2xl:col-span-1">
            <h1 className="text-[46px] 2xl:text-[70px] 1850:text-[80px] font-normal leading-[100%] w-full lg:max-w-[822px]">
              From Vision to Reality
              <br className="max-xl:hidden" />
              <strong className="gradient-text font-normal">
                {" "}
                We Make It Happen
              </strong>
            </h1>
            <p className="mt-6 text-[#F0F7FEB8] md:text-[21px] leading-[150%] w-full text-lg lg:max-w-[700px]">
              You have the idea. We have the expertise. At{" "}
              <strong className="text-white">Log-U</strong>, we build and scale{" "}
              <strong className="text-white">
                high-performance tech teams
              </strong>{" "}
              and deliver{" "}
              <strong className="text-white">turnkey software solutions</strong>{" "}
              that move your business forward.
            </p>

            {/* button part */}
            <div className="mt-8 inline-flex flex-col sm:flex-row gap-4 ">
              <Link
                href="#contact"
                className="group relative py-3 px-6 text-lg min-[950px]:text-[13px] max-md:w-[256px] min-[1056px]:text-sm min-[1353px]:text-lg font-medium bg-[#F0F7FE] hover:bg-[#030E21] hover:text-[#F0F7FE] text-[#030E21] border hover:border-[#F0F7FE] rounded-full inline-flex items-center justify-between gap-2.5 xl:gap-4 transition ease-in-out duration-300 uppercase"
              >
                SCALE YOUR TEAM
                <div className="relative w-6 h-5 xl:h-6 overflow-hidden">
                  <HiOutlineArrowRight className="text-xl xl:text-2xl absolute left-0 transition-transform duration-300 group-hover:translate-x-8  " />

                  <HiOutlineArrowRight className="text-xl xl:text-2xl absolute -left-6 transition-transform duration-300 group-hover:translate-x-6  " />
                </div>
              </Link>

              <Link
                href="#contact"
                className="group relative py-3 px-6 min-[950px]:text-[13px] text-lg min-[1056px]:text-sm min-[1353px]:text-lg font-medium bg-[#3276DE05] text-[#F0F7FE] rounded-full inline-flex items-center hover:bg-[#05142D] transition uppercase"
              >
                Build your tech
                <div className="relative w-6 h-5 xl:h-6 overflow-hidden ml-6">
                  <HiOutlineArrowRight className="text-xl xl:text-2xl absolute left-0 transition-transform duration-300 group-hover:translate-x-8  " />

                  <HiOutlineArrowRight className="text-xl xl:text-2xl absolute -left-6 transition-transform duration-300 group-hover:translate-x-6  " />
                </div>
              </Link>
            </div>
          </div>

          <div className="lg:relative">
            <div className="hidden lg:block w-full">
              <Image
                src="/banner-logo.png"
                alt="banner-logo"
                width={677}
                height={683}
                className="ml-auto w-[85%]"
              />
            </div>
            <div className="bg-primary w-44 h-44 absolute top-0 left-0 animate-moveBlurCircle1 rounded-full blur-[120px] lg:blur-[96px] transition-all duration-1000 -z-[1] lg:z-0" />
            <div className="bg-secondary w-44 h-44 absolute bottom-0 right-0 animate-moveBlurCircle2 rounded-full blur-[90px] lg:blur-[96px] transition-all duration-1000 -z-[1] lg:z-0" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
