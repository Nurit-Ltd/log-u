"use client";
import { executives } from "@/data/home";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
// import meetBanner from "@/assets/images/meet-banner.png";

export default function MeetSection() {
  return (
    <section className=" text-white py-16 px-4">
      <div className="relative">
        {/* <Image src="/meet-banner.png" alt="Image" width={1664} height={493} /> */}
        <div className="container_fluid">
          {/* <div className="w-full h-full bg-[url('/meet-banner.png')] bg-cover opacity-20 z-30"></div> */}
          <div className="w-full px-6 py-12 lg:py-16 lg:px-16 bg-cover overflow-hidden bg-[url('/meet-banner.jpg')] lg:rounded-[96px] rounded-[48px] z-30">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8 lg:max-2xl:gap-16">
              <div className="xl:w-1/2 space-y-6 lg:space-y-12">
                <h2 className="text-[40px] xl:text-[64px] leading-[100%] text-[#F0F7FE]">
                  Let's Meet Tomorrow
                </h2>
                <p className="text-xl lg:text-2xl leading-[140%] text-[#F0F7FEB8] max-w-[736px]">
                  We find that the best way to discuss the specific expectations
                  and requirements of our clients' software development projects
                  is by meeting with them in person.
                </p>
              </div>
              <div className="lg:w-1/2 w-full mx-auto  flex flex-col xl:flex-row gap-6 lg:justify-end">
                {executives.map((exec, index) => (
                  <div
                    key={index}
                    className="bg-white bg-opacity-10 backdrop-blur-lg p-[32px]  rounded-[32px] text-start flex flex-col items-start max-xl:justify-center lg:w-[200px] xl:w-[360px] w-full  "
                  >
                    <Image
                      src={exec.image}
                      alt={exec.name}
                      width={80}
                      height={80}
                      className="rounded-full"
                    />
                    <h4 className="text-[32px] leading-[140%] font-semibold mt-8">
                      {exec.name}
                    </h4>
                    <p className="text-2xl leading-[140%] text-[#F0F7FEB8] mt-1">
                      {exec.role}
                    </p>
                    <button className="group mt-8 lg:mt-[70px] w-full h-[56px] py-1 px-2 lg:px-4 lg:py-2 bg-white text-gray-800 font-regular rounded-full flex items-center justify-center hover:bg-transparent hover:text-white border border-transparent hover:border-white hover:duration-500">
                      REQUEST A MEETING
                      <div className="group ml-1 -mt-2 relative inline-flex items-center overflow-hidden">
                        <FaArrowRight className="relative text-md mt-2 left-2 group-hover:left-8 transition-all duration-300 ease-out" />
                        <FaArrowRight className="relative text-md mt-2 -left-8 group-hover:-left-2 transition-all duration-300 ease-out" />
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
