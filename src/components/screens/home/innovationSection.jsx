'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Susana',
    role: 'Executive',
    image: '/Rectangle 2.png',
    text: `As a Business Analyst at Log-U, I am assigned to a highly significant project for a prestigious client in Portugal. The project itself is particularly challenging, given the complexity of both the tasks and the client’s requirements.`,
  },
  {
    name: 'Leonardo',
    role: 'Executive',
    image: '/Rectangle 2 (1).png',
    text: `As a Business Analyst at Log-U, I am assigned to a highly significant project for a prestigious client in Portugal. The project itself is particularly challenging, given the complexity of both the tasks and the client’s requirements.`,
  },
];

export default function InnovationSection() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#0B1120] text-white py-16 px-4 md:px-8 lg:px-16 xl:px-24">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 text-center md:text-left">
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
          <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
            <button onClick={prevSlide} className="p-2 rounded-full bg-gray-700 hover:bg-gray-600">
              <ChevronLeft className="text-white" />
            </button>
            <span className="text-gray-400">
              {index + 1} / {testimonials.length}
            </span>
            <button onClick={nextSlide} className="p-2 rounded-full bg-gray-700 hover:bg-gray-600">
              <ChevronRight className="text-white" />
            </button>
          </div>
        </div>

        <div className="md:w-1/2 relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="min-w-full bg-[#131A2A] p-6 rounded-xl shadow-lg flex flex-col md:flex-row gap-6"
              >
                <div className="flex flex-col">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={400}
                    height={400}
                    className="object-cover"
                  />
                  <h4 className="text-lg font-semibold mt-1">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
                <p className="text-gray-300 md:text-left">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}