'use client';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useState } from 'react';
import Image from 'next/image';


const testimonials = [
  {
    name: "Susana",
    role: "Executive",
    image: "/testimonial-1.png",
    text: `As a Business Analyst at Log-U, I am assigned to a highly significant project for a prestigious client in Portugal. The project itself is particularly challenging, given the complexity of both the tasks and the client’s requirements.

From the very beginning, I have felt strong support and a warm welcome from the entire Log-U team, who consistently make an effort to track my expectations and celebrate my achievements as the project progresses.`,
  },
  {
    name: "Leonardo",
    role: "Executive",
    image: "/testimonial-2.png",
    text: `As a Business Analyst at Log-U, I am assigned to a highly significant project for a prestigious client in Portugal. The project itself is particularly challenging, given the complexity of both the tasks and the client’s requirements.`,
  },
  {
    name: "Andryev",
    role: "Executive",
    image: "/man3.png",
    text: `Throughout my journey at Log-U, I have been dedicated to developing innovative solutions, actively contributing to the company’s growth. This process has been crucial for my professional development, and it is incredibly rewarding to see my own progress aligned with Log-U’s success.`,
  },
  {
    name: "Susana",
    role: "Executive",
    image: "/testimonial-1.png",
    text: `As a Business Analyst at Log-U, I am assigned to a highly significant project for a prestigious client in Portugal. The project itself is particularly challenging, given the complexity of both the tasks and the client’s requirements.

From the very beginning, I have felt strong support and a warm welcome from the entire Log-U team, who consistently make an effort to track my expectations and celebrate my achievements as the project progresses.`,
  },
];

export default function InnovationSection() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1  : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === testimonials.length -1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#0B1120] text-white py-16 px-4 md:px-8 lg:px-16 xl:px-24">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        <div className="md:w-[33%] text-center md:text-left">
          <span className="text-sm mb-2 py-1 px-3 bg-gradient-to-r from-blue-600 to-pink-800 bg-clip-text text-transparent">
            Careers
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold mt-4">
            Excellence, Integrity & Innovation
          </h2>
          <p className="mt-4 text-gray-400">
            At Log-U, our culture is built on a foundation of{' '}
            <strong className="text-white">expertise, trust, and forward-thinking innovation.</strong>{' '}
            We believe that success comes from combining{' '}
            <strong className="text-white">technical mastery</strong> with a strong{' '}
            <strong className="text-white">ethical core</strong>, creating a workplace where both our team and our clients thrive.
          </p>
          <div className="flex items-center lg:ml-44 md:justify-start gap-4 mt-4">
            <button onClick={nextSlide} className="p-3 rounded-full bg-gray-950">
            <div className="group relative inline-flex items-center overflow-hidden">
       <FaArrowLeft className="relative text-md mt-2 -right-2 group-hover:right-8 transition-all duration-300 ease-out" />
      <FaArrowLeft className="relative text-md mt-2 -right-4 group-hover:right-2 transition-all duration-300 ease-out" />
    </div>
            </button>
            <span className="text-gray-400">
              {index + 1} / {testimonials.length}
            </span>
            <button onClick={prevSlide} className="p-3 rounded-full bg-gray-950">
            <div className="group relative inline-flex items-center overflow-hidden">
       <FaArrowRight className="relative text-md mt-2 left-2 group-hover:left-8 transition-all duration-300 ease-out" />
      <FaArrowRight className="relative text-md mt-2 -left-8 group-hover:-left-2 transition-all duration-300 ease-out" />
    </div>
            </button>
          </div>
        
        </div>
    
        <div className="md:w-[67%] relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="min-w-[80%] bg-[#131A2A] p-6 rounded-xl shadow-lg flex flex-col md:flex-row gap-6"
              >
                <div className="w-[40%]">
                <div className="flex flex-col ">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={1000}
                    height={1000}
                    className="object-cover"
                  />
                  <h4 className="text-lg font-semibold mt-1">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
                </div>
                <div className="w-[60%]">

                <p className="text-gray-300 md:text-left">{testimonial.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
    
    </section>
  );
}