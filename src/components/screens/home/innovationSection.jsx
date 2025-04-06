"use client";
import Button from "@/components/commoneComponent/Button";
import { testimonials } from "@/data/home";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
// Import Swiper components and styles
import { useState } from "react";
import "swiper/css";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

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
        <div className="mx-auto flex flex-col xl:flex-row gap-12 xl:gap-8">
          <div className="lg:w-[40%] lg:text-left relative pb-[90px] xl:pb-0 ">
            <Button>Careers</Button>
            <h2 className="text-[40px] xl:text-5xl text-[#F0F7FE] leading-[100%] mt-4 lg:mt-6">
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
                1024: {
                  slidesPerView: 1.3,
                  spaceBetween: 20,
                },
              }}
              className="w-full"
            >
              {testimonials.map((testimonial, i) => (
                <SwiperSlide key={i}>
                  <div className="xl:min-w-[80%] lg:min-w-[90%] max-lg:min-w-full bg-gradient-to-b from-[rgba(50,118,222,0.08)] to-[rgba(50,118,222,0)] border border-[#3276DE14] p-6 lg:p-7 xl:p-12  rounded-t-[48px] rounded-r-[48px] rounded-e-[48px] shadow-lg flex flex-col md:flex-row gap-6">
                    <div className="max-w-[360px] lg:w-[150px] xl:w-[260px]">
                      <div className="flex flex-col">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={1000}
                          height={1000}
                          className="object-cover"
                        />
                        <h4 className="text-[32px] text-[#F0F7FE] font-semibold leading-[140%] mt-6">
                          {testimonial.name}
                        </h4>
                        <p className="text-lg text-[#F0F7FEB8]">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    <div className="md:w-[60%] text-lg lg:text-xl leading-[140%] md:text-left text-[#F0F7FEB8] space-y-8">
                      <p>{testimonial.text[0]}</p>
                      <p>{testimonial.text[1]}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InnovationSection;