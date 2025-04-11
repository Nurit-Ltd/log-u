"use client";
import GradientBadge from "@/components/ui/gradient-badge";
import { testimonials } from "@/data/home";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "swiper/css";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function InnovationSection() {
  return (
    <section className="text-white py-16 overflow-hidden">
      <div className="container_fluid overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 items-center gap-12">
          <div className="lg:text-left">
            <GradientBadge>Careers</GradientBadge>
            <h2 className="text-[40px] lg:text-[32px] min-[1480px]:text-5xl font-regular mt-3">
              Log-U: Excellence, Integrity & Innovation
            </h2>
            <p className="mt-6 text-gray-400 xl:text-lg 2xl:text-xl">
              At <strong className="text-white">Log-U</strong>, our culture is
              built on a foundation of{" "}
              <strong className="text-white">
                expertise, trust, and forward-thinking innovation.
              </strong>{" "}
              We believe that success comes from combining{" "}
              <strong className="text-white">technical mastery</strong> with a
              strong <strong className="text-white">ethical core</strong>,
              creating a workplace where both our team and our clients thrive.
            </p>
            <div className="flex items-center gap-4 lg:ml-44 justify-normal xl:justify-end mt-4 px-4">
              <button className="prev-button p-3 rounded-full bg-[#3276DE05] border border-[#3276DE29]">
                <div className="group relative inline-flex items-center overflow-hidden">
                  <FaArrowLeft className="relative text-md mt-2 -right-2 group-hover:right-8 transition-all duration-300 ease-out" />
                  <FaArrowLeft className="relative text-md mt-2 -right-4 group-hover:right-2 transition-all duration-300 ease-out" />
                </div>
              </button>
              <button className="next-button p-3 rounded-full bg-[#3276DE05] border border-[#3276DE29]">
                <div className="group relative inline-flex items-center overflow-hidden">
                  <FaArrowRight className="relative text-md mt-2 left-2 group-hover:left-8 transition-all duration-300 ease-out" />
                  <FaArrowRight className="relative text-md mt-2 -left-8 group-hover:-left-2 transition-all duration-300 ease-out" />
                </div>
              </button>
            </div>
          </div>

          <div className="w-full relative xl:col-span-2">
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: ".prev-button",
                nextEl: ".next-button",
              }}
              slidesPerView={1}
              loop={true}
              spaceBetween={30}
              className="mySwiper"
              breakpoints={{
                768: {
                  slidesPerView: 1,
                },
                1024: {
                  slidesPerView: 1,
                },
                1280: {
                  slidesPerView: 1.5,
                },
              }}
            >
              {testimonials.map((testimonial, i) => (
                <SwiperSlide key={i}>
                  <div className=" bg-[#131A2A] p-6 lg:p-7 2xl:p-12 h-full xl:min-h-[440px] 2xl:min-h-[488px] rounded-t-3xl rounded-r-xl rounded-e-xl lg:rounded-t-[48px] lg:rounded-r-[48px] lg:rounded-e-[48px] shadow-lg flex flex-col lg:flex-row gap-6">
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
                        <h4 className="text-lg xl:text-3xl font-semibold mt-4">
                          {testimonial.name}
                        </h4>
                      </div>
                    </div>
                    <div className="">
                      <div className="text-gray-300 min-[1480px]:text-lg  min-[1920px]:text-xl md:text-left">
                        {testimonial.text.map((text, index) => (
                          <p key={index}>
                            <span className="block">{text}</span>
                            <br />
                          </p>
                        ))}
                      </div>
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
