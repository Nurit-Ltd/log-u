"use client";
import Button from "@/components/commoneComponent/Button";
import { additionalTech, steps, techOptions } from "@/data/home";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { AiOutlineCheck } from "react-icons/ai";

export default function Configurator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);
  const [projectDetails, setProjectDetails] = useState("");
  const [selectedTech, setSelectedTech] = useState([]);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleNext = () => {
    if (currentStep < steps.length) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const toggleTechSelection = (tech) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setCurrentStep(2);
  };

  return (
    <div className="py-20">
      <div className="container mx-auto text-center px-4">
        <Button>Contact</Button>
        <h1 className="text-[40px] md:text-5xl font-regular text-center my-6">
          Hi there! Use our configurator & start <br /> building.
        </h1>
      </div>

      <div className="flex items-center mb-6 w-full justify-center">
        <span className="max-w-full w-full h-[2px] border border-gray-600 text-gray-600" />
        {steps.map((step, index) => (
          <div key={step} className="flex items-center">
            <motion.div
              className={cn(
                "lg:w-16 lg:h-16 h-8 w-8 flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-300 relative lg:text-[32px] text-xl",
                step === currentStep
                  ? "after:content-[''] after:absolute border-blue-500 after:bg-blue-500 after:w-[80%] after:rounded-full after:-z-10 after:h-[80%] text-white"
                  : step < currentStep
                  ? "bg-[#6faa4c] border-[#6faa4c] text-blue-950"
                  : "border-gray-600 text-gray-600"
              )}
              initial={{ scale: 1 }}
              animate={{ scale: 1 }}
            >
              {step < currentStep ? <AiOutlineCheck /> : step}
            </motion.div>

            {index !== steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  "max-w-24 w-full min-w-11 h-[2px] border",
                  index === currentStep - 1
                    ? "border-blue-500 border-dashed"
                    : step < currentStep
                    ? "border-[#6faa4c]"
                    : "border-gray-600"
                )}
              />
            )}
          </div>
        ))}
        <span className="max-w-full w-full h-[2px] border border-gray-600 text-gray-600" />
      </div>
      <div className="container mx-auto text-center px-4">
        <p className="pb-5 text-2xl mt-20">
          Answer a few quick questions and let’s build something great together
        </p>

        <div className="text-center mx-auto w-fit text-2xl">
          {currentStep === 1 && (
            <div className="flex flex-col lg:flex-row w-full gap-4">
              <label
                className={`flex items-center px-12 h-[80px] rounded-full group transition border text-nowrap cursor-pointer gap-1.5 ${
                  selectedOption === "talent"
                    ? " text-white border-gray-800"
                    : "bg-[#030E21] border-gray-800"
                }`}
              >
                <input
                  type="radio"
                  name="option"
                  value="talent"
                  className="hidden"
                  onChange={() => handleOptionSelect("talent")}
                  checked={selectedOption === "talent"}
                />
                <div
                  className={`group w-16 h-16 mr-3 flex items-center justify-center border rounded-full flex-shrink-0 group-hover:bg-blue-600 transition-all duration-500 border-gray-950 hover:border-none ${
                    selectedOption === "talent"
                      ? "bg-blue-600 "
                      : "border-gray-800"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-gray-900 "
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.293 6.293a1 1 0 011.414 1.414L9 14.414l-4.707-4.707a1 1 0 111.414-1.414L9 11.586l7.293-7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                I want to create a product
              </label>

              <label
                className={`flex items-center px-12 h-[80px] rounded-full group transition border text-nowrap cursor-pointer gap-1.5 ${
                  selectedOption === "talent"
                    ? " text-white border-gray-800"
                    : "bg-[#030E21] border-gray-800"
                }`}
              >
                <input
                  type="radio"
                  name="option"
                  value="talent"
                  className="hidden"
                  onChange={() => handleOptionSelect("talent")}
                  checked={selectedOption === "talent"}
                />
                <div
                  className={`group w-16 h-16 mr-3 flex items-center justify-center border rounded-full flex-shrink-0 group-hover:bg-blue-600 transition-all duration-500 border-gray-950 hover:border-none ${
                    selectedOption === "talent"
                      ? "bg-blue-600 "
                      : "border-gray-800"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-gray-900"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.293 6.293a1 1 0 011.414 1.414L9 14.414l-4.707-4.707a1 1 0 111.414-1.414L9 11.586l7.293-7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                I need top-notch talent
              </label>
            </div>
          )}

          {currentStep === 2 && (
            <textarea
              className="lg:w-[800px] lg:-ml-28 w-full mx-auto p-3 rounded bg-gray-800 text-white border border-gray-600"
              rows="4"
              placeholder="Describe your project..."
              value={projectDetails}
              onChange={(e) => setProjectDetails(e.target.value)}
            />
          )}

          {currentStep === 3 && (
            <div className="flex border-b pb-5 border-gray-800 flex-wrap justify-center items-center gap-1 lg:w-[800px] lg:-ml-28 w-full mx-auto ">
              {techOptions.map((tech) => (
                <label
                  key={tech}
                  className="flex rounded-full  px-3 py-2 items-center cursor-pointer gap-x-2 shadow-lg bg-[#111e3a] group"
                >
                  <input
                    type="checkbox"
                    checked={selectedTech.includes(tech)}
                    onChange={() => toggleTechSelection(tech)}
                    className="hidden"
                  />
                  <div
                    className={`group w-5 h-5  border rounded-full group-hover:bg-blue-600 transition-all duration-500 border-gray-900 hover:border-none flex items-center justify-center  ${
                      selectedTech.includes(tech)
                        ? "bg-blue-600 "
                        : "border-gray-700"
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-gray-900"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.293 6.293a1 1 0 011.414 1.414L9 14.414l-4.707-4.707a1 1 0 111.414-1.414L9 11.586l7.293-7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span>{tech}</span>
                </label>
              ))}
            </div>
          )}

          {currentStep === 4 && (
            <div className="border-b pb-5 border-gray-800 flex max-lg:flex-wrap justify-center items-center gap-3 w-full mx-auto ">
              {additionalTech.map((tech) => (
                <label
                  key={tech}
                  className="flex items-center space-x-2 cursor-pointer pr-2 py-2 rounded-full shadow-md bg-blue-950"
                >
                  <input
                    type="checkbox"
                    checked={selectedTech.includes(tech)}
                    onChange={() => toggleTechSelection(tech)}
                    className="hidden"
                  />
                  <div
                    className={
                      "group w-10 h-10 hover:bg-blue-600 border border-gray-700 rounded-full flex items-center justify-center "
                    }
                  >
                    <div className="group absolute font-regular text-[20px] hover:text-white text-blue-500">
                      +
                    </div>
                  </div>

                  <span>{tech}</span>

                  <div
                    className={
                      "relative group w-10 h-10 hover:bg-blue-600 border border-gray-700 rounded-full flex items-center justify-center "
                    }
                  >
                    <div className="group absolute font-regular hover:text-white text-[30px] text-blue-500">
                      -
                    </div>
                  </div>
                </label>
              ))}
            </div>
          )}
          {currentStep === 5 && (
            <div className="lg:-ml-28 w-full mx-auto">
              <div className="flex lg:flex-row flex-col gap-x-5 font-regular text-[14px]">
                <label className="font-regular text-[14px] flex justify-between lg:inline-block ">
                  Full Name
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-[400px] p-3 rounded-lg bg-slate-900 text-white border border-gray-600"
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, name: e.target.value })
                    }
                  />
                </label>
                <label className="font-regular text-[14px] flex justify-between lg:inline-block max-lg:pt-5 ">
                  {" "}
                  Email Address
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-[400px] p-3 rounded-lg bg-slate-900 text-white border border-gray-600"
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, email: e.target.value })
                    }
                  />
                </label>
              </div>
              <div className="flex lg:flex-row flex-col gap-x-5 font-regular text-[14px] pt-5">
                <label className="font-regular text-[14px] flex justify-between lg:inline-block ">
                  Country
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-[400px] p-3 rounded-lg bg-slate-900 text-white border border-gray-600"
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, name: e.target.value })
                    }
                  />
                </label>
                <label className="font-regular text-[14px] flex justify-between lg:inline-block max-lg:pt-5 ">
                  {" "}
                  Company
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-[400px] p-3 rounded-lg bg-slate-900 text-white border border-gray-600"
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, email: e.target.value })
                    }
                  />
                </label>
              </div>
              <div className="flex mt-5 gap-x-3">
                <input
                  type="radio"
                  class="appearance-none w-6 h-6 bg-blue-600 border-2 border-gray-300 rounded-md checked:border-blue-800 checked:bg-blue-800 focus:outline-none "
                ></input>
                <p className="font-regular text-[14px]">
                  You agree to our friendly{" "}
                  <a href="#" className="text-blue-500 underline text-[18px]">
                    privacy policy
                  </a>{" "}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end my-3">
          {currentStep > 1 && (
            <button
              onClick={handlePrev}
              className="group hover:text-white flex items-center px-5 py-2 bg-white text-gray-700 rounded-full  transition hover:bg-transparent border hover:border-gray-500"
            >
              <div className="group ml-1 -mt-2 relative inline-flex items-center overflow-hidden">
                <FiArrowLeft className="relative text-md mt-2 -right-1 group-hover:right-4 transition-all duration-300 ease-out" />
                <FiArrowLeft className="relative text-md mt-2 -right-4 group-hover:right-2 transition-all duration-300 ease-out" />
              </div>{" "}
              Previous
            </button>
          )}
          {selectedOption && currentStep < 5 && (
            <button
              onClick={handleNext}
              className="group hover:text-white flex items-center px-5 py-2 ml-4 bg-white text-gray-700 rounded-full hover:bg-transparent border hover:border-gray-500 transition"
            >
              Next
              <div className="group ml-1 -mt-2 relative inline-flex items-center overflow-hidden">
                <FiArrowRight className="relative text-md mt-2 left-2 group-hover:left-8 transition-all duration-300 ease-out" />
                <FiArrowRight className="relative text-md mt-2 -left-8 group-hover:-left-2 transition-all duration-300 ease-out" />
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
