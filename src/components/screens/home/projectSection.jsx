"use client";
import { slides } from "@/data/home";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
// Import Swiper components and styles
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const ProjectSection = () => {
  const [swiper, setSwiper] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!swiper) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return prev + 1;
        return prev;
      });
    }, 80); // 8000ms / 100 steps

    swiper.on("slideChange", () => {
      setProgress(0);
    });

    return () => {
      clearInterval(interval);
    };
  }, [swiper]);

  return (
    <section className="bg-gradient-to-r from-[#1F3A6E] to-[#3276DE] text-white space-y-4 relative py-12 xl:pt-24">
      <div className="container_fluid">
        <div className="flex lg:items-center lg:justify-between lg:flex-row flex-col">
          <div className="lg:w-1/2 w-full ">
            <h3 className="font-medium font-seravek text-[#F0F7FE] bg-[#3276DE14] inline-block mb-3 py-2 px-5 rounded-full">
              Past Projects
            </h3>
            <div className="space-y-2">
              <h1 className="text-[40px] md:text-5xl font-regular font-seravek text-[#F0F7FE]">
                Proven Expertise, Real Impact
              </h1>
              <p className="text-[#F0F7FEB8] font-regular font-seravek max-w-2xl">
                At Log-U, we deliver high-quality software solutions across
                industries—from fintech to healthcare—helping businesses
                innovate, scale, and stay competitive.
              </p>
            </div>
          </div>
          <div className="w-fit relative mt-4">
            <div className="flex items-center justify-center space-x-4 text-white font-seravek">
              <button
                onClick={() => swiper?.slidePrev()}
                className="rounded-full p-2 bg-primary/75 border border-blue-500"
              >
                <div className="group relative inline-flex items-center overflow-hidden">
                  <FaArrowLeft className="mt-2 relative right-4 group-hover:-right-2 transition-all duration-300 ease-out" />
                  <FaArrowLeft className="mt-2 relative right-2 group-hover:-right-4 transition-all duration-300 ease-out" />
                </div>
              </button>
              <button
                onClick={() => swiper?.slideNext()}
                className="rounded-full p-2 bg-primary/75 border border-blue-500"
              >
                <div className="group relative inline-flex items-center overflow-hidden">
                  <FaArrowRight className="mt-2 relative right-4 group-hover:-right-2 transition-all duration-300 ease-out" />
                  <FaArrowRight className="mt-2 relative right-2 group-hover:-right-4 transition-all duration-300 ease-out" />
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden mt-8 min-h-[620px]">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-[rgba(240,247,254,0.08)]">
            <div
              className="h-1 bg-white transition-all duration-[100ms] text-[32px] max-lg:text-[24px] ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <Swiper
            onSwiper={setSwiper}
            modules={[Navigation, Autoplay]}
            autoplay={{
              delay: 8000,
              disableOnInteraction: false,
            }}
            className="h-full"
            spaceBetween={20}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="grid lg:grid-cols-2 font-extralight gap-8 2xl:gap-16 pt-8">
                  <img
                    src={slide.image}
                    alt="Project Image"
                    className="w-full h-full object-cover rounded-xl overflow-hidden block lg:hidden"
                  />
                  <div className="relative w-full h-full lg:h-[500px] max-lg:h-[550px] rounded-xl overflow-hidden bg-cover bg-center flex-shrink-0 hidden lg:block">
                    <img
                      src={slide.image}
                      alt="Project Image"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center lg:gap-12 gap-4 text-gray-300 pb-4 border-b-[1px] border-b-[rgba(240,247,254,0.08)]">
                      <span className="font-normal text-2xl lg:text-[32px] text-[#F0F7FE]">
                        {slide.title}
                      </span>
                      <span className="font-extralight text-lg lg:text-[24px] leading-[140%] text-[rgba(240,247,254,0.72)]">
                        {slide.location}
                      </span>
                    </div>
                    <h2 className="lg:text-[40px] text-[32px] font-normal text-[#F0F7FE]">
                      {slide.headline}
                    </h2>
                    <p className="font-normal lg:text-xl text-lg text-[#F0F7FEB8]">
                      <strong className="font-bold text-[#F0F7FE]">
                        Project Description:
                      </strong>
                      <br />
                      {slide.description}
                    </p>
                    {slide.impact && slide.impact.length > 0 && (
                      <div className="pt-4 font-normal lg:text-xl text-lg text-[#F0F7FEB8]">
                        <span className="font-bold text-[#F0F7FE]">
                          Impact:
                        </span>
                        <ul className="list-disc list-outside text-[#F0F7FEB8] space-y-1 mt-2">
                          {slide.impact.map((item, idx) => (
                            <li
                              className="ml-6"
                              key={idx}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="pt-5 lg:text-xl text-lg text-[#F0F7FE]">
                      <h4 className="font-bold">Technologies:</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {slide.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="bg-none text-[rgba(240,247,254,0.7)] border border-[rgba(240,247,254,0.7)] px-5 py-1 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
