"use client";
import { testimonials } from "@/data/home";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
// Import Swiper components and styles
import { useState } from "react";
import "swiper/css";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper } from "swiper/react";

function InnovationSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.realIndex);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <section className="text-white py-16 px-4 md:px-8 lg:px-16 xl:px-24 overflow-hidden">
      <div className="container_fluid mx-auto overflow-hidden">
        <div className="mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-[40%] lg:text-left">
            <span className="text-sm mb-2 py-1 px-3 bg-gradient-to-r from-blue-600 to-pink-800 bg-clip-text text-transparent">
              Careers
            </span>
            <h2 className="text-[40px] lg:[32px] min-[1480px]:text-5xl font-regular mt-3">
              Excellence, Integrity & Innovation
            </h2>
            <p className="text-[19px] text-[#F0F7FEB8] mt-8 max-w-[517px]">
              At Log-U, our culture is built on a foundation of{" "}
              <strong className="text-[#F0F7FE] font-bold">
                expertise, trust, and forward-thinking innovation.
              </strong>{" "}
              We believe that success comes from combining{" "}
              <strong className="text-[#F0F7FE] font-bold">
                technical mastery
              </strong>{" "}
              with a strong{" "}
              <strong className="text-[#F0F7FE] font-bold">ethical core</strong>
              , creating a workplace where both our team and our clients thrive.
            </p>
            <div className="absolute bottom-0 right-6 flex items-center justify-center gap-4 z-40">
              <button 
                className={`prev-button p-3 rounded-full ${
                  isBeginning 
                    ? 'bg-[#3276DE05] opacity-50' 
                    : 'bg-[#3276DE05] hover:bg-[#3276DE10]'
                } backdrop-blur-[64px] group relative`}
                disabled={isBeginning}
              >
                <div className="inline-flex items-center overflow-hidden">
                  <FaArrowLeft className="relative text-md mt-2 -right-2 group-hover:right-8 transition-all duration-300 ease-out" />
                  <FaArrowLeft className="relative text-md mt-2 -right-4 group-hover:right-2 transition-all duration-300 ease-out" />
                </div>
              </button>
              <span className="text-gray-400 text-nowrap">
                {activeIndex + 1} / {testimonials.length}
              </span>
              <button 
                className={`next-button p-3 rounded-full ${
                  isEnd 
                    ? 'bg-[#3276DE05] opacity-50 ' 
                    : 'bg-[#3276DE05] hover:bg-[#3276DE10]'
                } backdrop-blur-[64px] group relative`}
                disabled={isEnd}
              >
                <div className="inline-flex items-center overflow-hidden">
                  <FaArrowRight className="relative text-md mt-2 left-2 group-hover:left-8 transition-all duration-300 ease-out" />
                  <FaArrowRight className="relative text-md mt-2 -left-8 group-hover:-left-2 transition-all duration-300 ease-out" />
                </div>
              </button>
            </div>
          </div>

          {/* Careers main content */}
          <div className="xl:w-[67%] w-full relative overflow-hidden">
            <Swiper
              modules={[Navigation, Pagination]}
              navigation={{
                prevEl: ".prev-button",
                nextEl: ".next-button",
              }}
              onSlideChange={handleSlideChange}
              onSwiper={(swiper) => {
                setIsBeginning(swiper.isBeginning);
                setIsEnd(swiper.isEnd);
              }}
              slidesPerView={1}
              breakpoints={{
                1600: {
                  slidesPerView: 1.3,
                  spaceBetween: 20,
                },
              }}
              className="w-full"
            >
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="2xl:min-w-[80%] min-w-[80%] lg:min-w-[95%] xl:min-w-[90%] max-md:min-w-full bg-[#131A2A] p-6 lg:p-7 2xl:p-12 rounded-t-3xl rounded-r-xl rounded-e-xl lg:rounded-t-[48px] lg:rounded-r-[48px] lg:rounded-e-[48px] shadow-lg flex flex-col lg:flex-row gap-6"
                >
                  <div className="">
                    <div className="flex flex-col ">
                      <div className="max-w-[360px] w-full xl:w-[150px] lg:w-[100px] min-[1920px]:w-[260px]">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={1000}
                          height={1000}
                          className="object-cover"
                        />
                      </div>
                      <h4 className="text-lg font-semibold mt-1">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-400">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <div className="">
                    <p className="text-gray-300 min-[1480px]:text-lg lg:text-[13px] min-[1920px]:text-xl md:text-left">
                      {testimonial.text}
                    </p>
                  </div>
                </div>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InnovationSection;