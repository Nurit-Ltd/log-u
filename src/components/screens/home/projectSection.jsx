"use client";
import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ProjectSection = () => {
  const slides = [
    {
      image: "/sowrdhelth 1.png",
      title: "Sword Health",
      location: "United States, Portugal",
      headline: "Revolutionizing digital healthcare",
      description:
        "We helped develop a support ticket management platform aimed at improving communication between clients and healthcare professionals. The system allows healthcare providers to efficiently manage support requests, optimizing their workflow and response times",
      impact: [
        "Faster ticket management, allowing professionals to focus on patient care.",
        "Organized and structured communication, reducing delays in responses.",
      ],
      technologies: ["Golang", "gRPC", "Google Cloud", "Kubernetes", "MySQL", "Vue.js"],
    },
    {
      image: "/Project2.png",
      title: "Emerson",
      location: "United States, United Kingdom",
      headline: "Global Automation Solutions",
      description:
        "We were engaged in critical infrastructure projects for the European Commission, focusing on cloud automation, scalability, and DevOps best practices. This played a key role in optimizing container orchestration, deployment automation, and infrastructure management to ensure efficient and reliable operations.",
      impact: [
        "Increased Automation & Efficiency – Reduced manual intervention & improved system reliability",
         "Scalable Infrastructure – Enabled flexible and secure cloud environments aligned with EU regulatory standards.",
      ],
      technologies: ["Python", "SamModbus", "Pycharm ", "Plotly"],
    },
    {
      image: "/sowrdhelth 1.png",
      title: "Sword Health",
      location: "United States, Portugal",
      headline: "Revolutionizing digital healthcare",
      description:
        "We helped develop a support ticket management platform aimed at improving communication between clients and healthcare professionals. The system allows healthcare providers to efficiently manage support requests, optimizing their workflow and response times",
      impact: [
        "Faster ticket management, allowing professionals to focus on patient care.",
        "Organized and structured communication, reducing delays in responses.",
      ],
      technologies: ["Golang", "gRPC", "Google Cloud", "Kubernetes", "MySQL", "Vue.js"],
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const transitionTime = 8000; 

  useEffect(() => {
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return prev + 1;
        return prev;
      });
    }, transitionTime / 100); 

    
    const timeout = setTimeout(() => {
      nextSlide();
      setProgress(0);
    }, transitionTime);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0); 
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0); 
  };

  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-500 text-white px-6 md:px-12 space-y-8 py-[80px] relative">
      <div className="space-y-4">
        <h3 className="text-[16px] font-medium font-seravek text-blue-50 bg-blue-900 inline-block py-2 px-3 rounded-full">Past Projects</h3>
        <h1 className="text-[48px] font-regular font-seravek text-blue-50">Proven Expertise, Real Impact</h1>
        <p className="text-blue-50 font-regular font-seravek max-w-2xl text-[px]">
        At Log-U, we have a track record of delivering high-quality software solutions for businesses across industries. From fintech to healthcare, our expertise spans a variety of domains, helping companies innovate, scale, and stay ahead in a competitive landscape.
        </p>
      </div>
  <div className="flex items-center justify-center space-x-4 absolute top-60 right-[80px] transform -translate-y-1/2 text-white font-seravek">
  <button   
    onClick={prevSlide}
  >
      <div className="group relative inline-flex items-center overflow-hidden">
      <FaArrowLeft className="relative text-md mt-2 -right-1 group-hover:right-5 transition-all duration-300 ease-out" />
      <FaArrowLeft className="relative text-md mt-2 -right-4 group-hover:right-4 transition-all duration-300 ease-out" />
    </div>
  </button>
  <div className="w-9">
  <span className="text-sm font-regular">{currentSlide + 1} / {slides.length}</span>
  </div>
  <button
    
    onClick={nextSlide}
  >
     <div className="group relative inline-flex items-center overflow-hidden">
      <FaArrowRight className="mt-2 relative right-4 group-hover:-right-1 transition-all duration-300 ease-out" />
      <FaArrowRight className="mt-2 relative right-4 group-hover:-right-4 transition-all duration-300 ease-out" />
    </div>
  </button>

   </div>
   <div className=" top-[-90px] left-0 w-full h-[2px] bg-gray-400">
    <div
      className="h-[2px] bg-white transition-all duration-[100ms] ease-linear"
      style={{ width: `${progress}%` }}
    ></div>
  </div>
   <div className="relative overflow-hidden rounded-xl shadow-lg">



  <div className="grid md:grid-cols-2 gap-8 py-8 relative">
    <div className="relative">
 
      <img
        src={slides[currentSlide].image}
        alt="Project Image"
        className="w-full h-[400px] object-cover rounded-xl"
      />
    </div>

    <div className="space-y-4">
      <div className="flex items-center space-x-2 text-sm text-gray-300 border-b pb-5 border-gray-400">
        <span className="font-bold text-white">{slides[currentSlide].title}</span>
        <span>{slides[currentSlide].location}</span>
      </div>
      <h2 className="text-2xl font-bold">{slides[currentSlide].headline}</h2>
      <p className="text-gray-200">
        <span className="font-bold">Project Description:</span>{" "}
        {slides[currentSlide].description}
      </p>
      <div>
        <span className="font-bold">Impact:</span>
        <ul className="list-disc list-inside text-gray-200 space-y-1 mt-2">
          {slides[currentSlide].impact.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div >
        <h4 className="font-bold">Technologies:</h4>
        <div className="flex flex-wrap gap-2 mt-2">
          {slides[currentSlide].technologies.map((tech) => (
            <span
              key={tech}
              className="bg-white text-blue-900 px-3 py-1 rounded-full text-sm font-medium shadow-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
</div>

    </section>
  );
};

export default ProjectSection;
