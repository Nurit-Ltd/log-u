"use client";
import { testimonials } from "@/data/home";
import Image from "next/image";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function InnovationSection() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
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
              Log-U: Excellence, Integrity & Innovation
            </h2>
            <p className="mt-4 text-gray-400">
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
            <div className="flex items-center lg:ml-44 justify-center xl:justify-start mt-4 px-4">
              <button
                onClick={prevSlide}
                className="p-3 rounded-full bg-gray-950"
              >
                <div className="group relative inline-flex items-center overflow-hidden">
                  <FaArrowLeft className="relative text-md mt-2 -right-2 group-hover:right-8 transition-all duration-300 ease-out" />
                  <FaArrowLeft className="relative text-md mt-2 -right-4 group-hover:right-2 transition-all duration-300 ease-out" />
                </div>
              </button>
              {/*   <span className="text-gray-400 text-nowrap">
                {index + 1} / {testimonials.length}
              </span> */}
              <button
                onClick={nextSlide}
                className="p-3 rounded-full bg-gray-950"
              >
                <div className="group relative inline-flex items-center overflow-hidden">
                  <FaArrowRight className="relative text-md mt-2 left-2 group-hover:left-8 transition-all duration-300 ease-out" />
                  <FaArrowRight className="relative text-md mt-2 -left-8 group-hover:-left-2 transition-all duration-300 ease-out" />
                </div>
              </button>
            </div>
          </div>

          <div className="xl:w-[67%] w-full relative overflow-hidden">
            <div
              className="flex gap-[3%] transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${index * 83}%)` }}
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
                      <h4 className="text-lg xl:text-3xl font-semibold mt-4">
                        {testimonial.name}
                      </h4>
                      {/*  <p className="text-sm text-gray-400">
                        {testimonial.role}
                      </p> */}
                    </div>
                  </div>
                  <div className="">
                    <div className="text-gray-300 min-[1480px]:text-lg lg:text-[13px] min-[1920px]:text-xl md:text-left">
                      {testimonial.text.map((text, index) => (
                        <p key={index}>
                          <span
                            key={index}
                            className="block"
                          >
                            {text}
                          </span>
                          <br />
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
