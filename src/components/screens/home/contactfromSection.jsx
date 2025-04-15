"use client";
import GradientBadge from "@/components/ui/gradient-badge";
import { countryData, steps, techOptions } from "@/data/home";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { AiOutlineCheck } from "react-icons/ai";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Swal from "sweetalert2";

export default function Configurator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);
  const [projectDetails, setProjectDetails] = useState("");
  const [selectedTech, setSelectedTech] = useState([]);
  const [additionalTech, setAdditionalTech] = useState([]);
  const [codeOpen, setCodeOpen] = useState(false);
  const [agree, setAgree] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    message: "",
    number: "+351",
  });
  const [techCounts, setTechCounts] = useState(() => {
    const initial = {};
    techOptions.forEach((tech) => {
      initial[tech] = 1;
    });
    return initial;
  });

  const toggleTechSelection = (tech) => {
    setSelectedTech((prev) =>
      prev.includes(tech)
        ? prev.filter((item) => item !== tech)
        : [...prev, tech]
    );
  };

  const increaseCount = (tech) => {
    setTechCounts((prev) => ({
      ...prev,
      [tech]: prev[tech] + 1,
    }));
  };

  const decreaseCount = (tech) => {
    setTechCounts((prev) => ({
      ...prev,
      [tech]: Math.max(1, prev[tech] - 1),
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // const toggleTechSelection = (tech) => {
  //   setSelectedTech((prev) =>
  //     prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
  //   );
  // };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    // setCurrentStep(2);
  };

  const handleSubmit = () => {
    Swal.fire({
      position: "center",
      title: "Thank you for your contact!",
      text: "We will get back to you shortly!",
      icon: "success",
    });
    setCurrentStep(1);
    setSelectedOption(null);
    setProjectDetails("");
    setSelectedTech([]);
    setUserInfo({
      name: "",
      email: "",
      message: "",
      number: "+351",
    });
    setCodeOpen(false);
    setSelectedCountry(null);
  };

  return (
    <section
      id="contact"
      className="py-20"
    >
      <div className="container_fluid text-center">
        <GradientBadge>Contact</GradientBadge>
        <h1 className="text-[40px] md:text-5xl font-regular text-center my-6">
          Hi there! Use our configurator & start{" "}
          <br className="max-lg:hidden" /> building.
        </h1>
      </div>

      <div className="flex items-center mb-6 w-full justify-center">
        <span className="max-w-full w-full h-[2px] border-[1px] border-[rgba(50,119,222,0.16)]" />
        {steps.map((step, index) => (
          <div
            key={step}
            className="flex items-center"
          >
            <motion.div
              className={cn(
                "lg:w-16 lg:h-16 h-8 w-8 flex-shrink-0 flex items-center justify-center text-[#3276DE] rounded-full border-2 transition-all duration-300 relative lg:text-[32px] text-xl",
                step === currentStep
                  ? "after:content-[''] after:absolute border-[#3276DE] text-[#F0F7FE] after:bg-[#3276DE] after:w-[80%] after:rounded-full after:-z-10 after:h-[80%]"
                  : step < currentStep
                  ? "bg-[#6faa4c] border-[#6faa4c] text-blue-950"
                  : "border-[#3276DE] text-[#F0F7FE]"
              )}
              initial={{ scale: 1 }}
              animate={{ scale: 1 }}
            >
              {step < currentStep ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 22 20"
                  fill="none"
                  className="w-4 h-4 md:h-6"
                >
                  <path
                    d="M1 11L9 19L21 1"
                    stroke="#030E21"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                step
              )}
            </motion.div>

            {index !== steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  "xl:w-32 w-full min-w-11 h-[2px] border",
                  index === currentStep - 1
                    ? "border-blue-500 border-dashed"
                    : step < currentStep
                    ? "border-[#6faa4c]"
                    : "border-[rgba(50,119,222,0.16)]"
                )}
              />
            )}
          </div>
        ))}
        <span className="max-w-full w-full h-[2px] border-[1px] border-[rgba(50,119,222,0.16)]" />
      </div>
      <div className="container_fluid mx-auto text-center px-4">
        <div className="text-center mx-auto sm:text-2xl text-lg">
          {currentStep === 1 && (
            <>
              <p className="pb-5 text-2xl mt-12">
                Answer a few quick questions and let’s build something great
                together
              </p>
              <div className="flex flex-col lg:flex-row w-full items-center justify-center gap-4">
                <label
                  className={`flex items-center px-8 h-[80px] rounded-full bg-[rgba(50,119,222,0.08)] group transition text-nowrap cursor-pointer gap-1.5 `}
                >
                  <input
                    type="radio"
                    name="option"
                    value="talent"
                    className="hidden"
                    onChange={() => handleOptionSelect("project")}
                    checked={selectedOption === "project"}
                  />
                  <div
                    className={cn(
                      "group w-8 h-8 mr-3 flex  items-center justify-center border rounded-full flex-shrink-0 border-[rgba(50,119,222,0.16)] bg-[#030E21] group-hover:bg-[#3276DE] transition-all duration-500",
                      selectedOption === "project" && "bg-[#3276DE]"
                    )}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="16"
                      viewBox="0 0 18 16"
                      fill="none"
                      className={cn(
                        "text-base hidden group-hover:block h-6 text-gray-900 ",
                        selectedOption === "project" && "block"
                      )}
                    >
                      <path
                        d="M1.5 8.75L7.5 14.75L16.5 1.25"
                        stroke="#030E21"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  I want to create a product
                </label>
                <label
                  className={`flex items-center px-8 h-[80px] rounded-full bg-[rgba(50,119,222,0.08)] group transition text-nowrap cursor-pointer gap-1.5 `}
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
                    className={cn(
                      "group w-8 h-8 mr-3 flex  items-center justify-center border rounded-full flex-shrink-0 border-[rgba(50,119,222,0.16)] bg-[#030E21] group-hover:bg-[#3276DE] transition-all duration-500",
                      selectedOption === "talent" && "bg-[#3276DE]"
                    )}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="16"
                      viewBox="0 0 18 16"
                      fill="none"
                      className={cn(
                        "text-base hidden group-hover:block h-6 text-gray-900 ",
                        selectedOption === "talent" && "block"
                      )}
                    >
                      <path
                        d="M1.5 8.75L7.5 14.75L16.5 1.25"
                        stroke="#030E21"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  I need top-notch talent
                </label>
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <p className="pb-5 text-2xl mt-12">
                Let's turn ideas into reality. Tell us about your software
                development solution.
              </p>
              <textarea
                className="lg:max-w-[1102px] lg:min-h-[200px] w-full mx-auto p-5 text-xl rounded-2xl bg-[rgb(9,24,49)] outline-none text-white border border-[rgba(50,119,222,0.16)]"
                rows="4"
                placeholder="Describe your project..."
                value={projectDetails}
                onChange={(e) => setProjectDetails(e.target.value)}
              />
            </>
          )}

          {currentStep === 3 && (
            <>
              <p className="pb-5 text-2xl mt-12">
                Sounds cool! What skills will you need on the team?
              </p>
              <div className="flex border-b pb-5 border-gray-800 flex-wrap justify-center items-center gap-1 lg:max-w-[1102px] lg:min-h-[200px] w-full mx-auto ">
                {techOptions.map((tech) => (
                  <label
                    key={tech}
                    className={cn(
                      "flex rounded-full  px-5 py-2.5 items-center cursor-pointer gap-x-2 shadow-lg  group",
                      selectedTech.includes(tech)
                        ? "bg-[#3276DE] "
                        : "bg-[#111e3a]"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={selectedTech.includes(tech)}
                      onChange={() => {
                        toggleTechSelection(tech);
                        setAdditionalTech((prev) =>
                          prev.includes(tech)
                            ? prev.filter((item) => item !== tech)
                            : [...prev, tech]
                        );
                      }}
                      className="hidden"
                    />
                    <div
                      className={cn(
                        "group w-8 h-8  border rounded-full border-[rgba(50,119,222,0.16)] bg-[#030E21] transition-all duration-500 flex items-center justify-center",
                        selectedTech.includes(tech)
                          ? "bg-white "
                          : "border-[rgba(50,119,222,0.16)] bg-[#030E21] group-hover:bg-blue-600"
                      )}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="16"
                        viewBox="0 0 18 16"
                        fill="none"
                        className={cn(
                          "text-base hidden group-hover:block h-6 text-gray-900 ",
                          selectedTech.includes(tech) && "block"
                        )}
                      >
                        <path
                          d="M1.5 8.75L7.5 14.75L16.5 1.25"
                          stroke="#030E21"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="font-medium">{tech}</span>
                  </label>
                ))}
              </div>
            </>
          )}

          {currentStep === 4 && (
            <>
              <p className="pb-5 text-2xl mt-12">
                How many Engineers do you need for each technology?
              </p>
              <div className="border-b pb-5 border-gray-800 flex max-lg:flex-wrap justify-center items-center gap-3 w-full mx-auto">
                {additionalTech.map((tech) => (
                  <label
                    key={tech}
                    className="flex items-center space-x-2 bg-[rgba(50,119,222,0.08)] cursor-pointer pr-4 py-2 rounded-full shadow-md text-xl"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTech.includes(tech)}
                      onChange={() => toggleTechSelection(tech)}
                      className="hidden"
                    />

                    <div
                      className="flex w-11 h-11 justify-center border rounded-full transform duration-300 hover:bg-[#3276DE] border-[rgba(50,119,222,0.16)] items-center text-[20px] hover:text-white cursor-pointer text-blue-500"
                      onClick={() => decreaseCount(tech)}
                    >
                      -
                    </div>

                    <p className="font-medium text-center">
                      <span className="block">{tech}</span>
                      <span>{techCounts[tech]}</span>
                    </p>

                    <div
                      className="flex w-11 h-11 justify-center border rounded-full transform duration-300 hover:bg-[#3276DE] border-[rgba(50,119,222,0.16)] items-center text-[20px] hover:text-white cursor-pointer text-blue-500"
                      onClick={() => increaseCount(tech)}
                    >
                      +
                    </div>
                  </label>
                ))}
              </div>
            </>
          )}
          {currentStep === 5 && (
            <>
              <p className="pb-5 text-2xl mt-12">
                Let's meet to discuss your needs in depth!
              </p>
              <div className="w-full mx-auto text-center lg:max-w-[1102px]">
                <div className="flex lg:flex-row mx-auto flex-col gap-5 mb-5 font-regular text-xl w-[300px] sm:w-[360px] lg:w-full">
                  <div className="flex flex-col items-start gap-1 w-full lg:w-1/2">
                    <label
                      htmlFor="name"
                      className="font-regular text-xl"
                    >
                      Full Name <span className="text-red-900">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Enter your full name"
                      className="w-full outline-none p-3 rounded-lg bg-[rgba(50,119,222,0.08)] text-white border border-[rgba(50,119,222,0.16)]"
                      onChange={(e) =>
                        setUserInfo({ ...userInfo, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col items-start gap-1 w-full lg:w-1/2">
                    <label
                      htmlFor="email"
                      className="font-regular text-xl"
                    >
                      Email Address <span className="text-red-900">*</span>
                    </label>
                    <input
                      type="text"
                      id="email"
                      placeholder="Enter your email address"
                      className="w-full outline-none p-3 rounded-lg bg-[rgba(50,119,222,0.08)] text-white border border-[rgba(50,119,222,0.16)]"
                      onChange={(e) =>
                        setUserInfo({ ...userInfo, email: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="flex lg:flex-row mx-auto flex-col gap-5 mb-5 font-regular text-xl w-[300px] sm:w-[360px] lg:w-full">
                  <div className="flex flex-col items-start gap-1 w-full lg:w-1/2 relative">
                    <label
                      htmlFor="number"
                      className="font-regular text-xl"
                    >
                      Number <span className="text-red-900">*</span>
                    </label>

                    <label
                      className="w-full relative"
                      htmlFor="number"
                    >
                      <div
                        className="w-12 h-8 overflow-hidden bg-cover absolute left-5 top-1/2 -translate-y-1/2 cursor-pointer"
                        onClick={() => setCodeOpen(!codeOpen)}
                      >
                        <img
                          className="object-cover w-full h-full"
                          src={selectedCountry?.flag || "/portu.jpg"}
                          alt="Flag"
                        />
                      </div>

                      <input
                        type="text"
                        id="number"
                        className="w-full pl-20 outline-none p-3 rounded-lg bg-[rgba(50,119,222,0.08)] text-white border border-[rgba(50,119,222,0.16)]"
                        onChange={(e) =>
                          setUserInfo({ ...userInfo, number: e.target.value })
                        }
                        value={userInfo.number}
                      />
                    </label>

                    {codeOpen && (
                      <div className="absolute -bottom-5 translate-y-full left-0 w-full h-[200px] bg-[rgb(18,31,51)] rounded-lg shadow-lg overflow-y-auto z-50">
                        <table className="w-full text-left border-collapse">
                          <thead className="sticky top-0 bg-[rgb(20,34,56)]">
                            <tr>
                              <th className="text-white p-3">Flag</th>
                              <th className="text-white p-3">Code</th>
                              <th className="text-white p-3">Country</th>
                            </tr>
                          </thead>
                          <tbody>
                            {countryData.map((country, index) => (
                              <tr
                                key={index}
                                className="hover:bg-[rgba(50,119,222,0.2)] cursor-pointer transition-all"
                                onClick={() => {
                                  setSelectedCountry(country);
                                  setUserInfo({
                                    ...userInfo,
                                    number: country.dialCode,
                                  });
                                  setCodeOpen(false);
                                }}
                              >
                                <td className="p-3">
                                  <img
                                    className="w-8 h-8 rounded-full"
                                    src={country.flag || "/portu.jpg"}
                                    alt={country.name}
                                  />
                                </td>
                                <td className="text-white p-3">
                                  {country.dialCode}
                                </td>
                                <td className="text-white p-3">
                                  {country.name}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-start gap-1 w-full lg:w-1/2">
                    <label
                      htmlFor="companyName"
                      className="font-regular text-xl"
                    >
                      Company Name <span className="text-red-900">*</span>
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      placeholder="Enter your business name"
                      className="w-full outline-none p-3 rounded-lg bg-[rgba(50,119,222,0.08)] text-white border border-[rgba(50,119,222,0.16)]"
                      onChange={(e) =>
                        setUserInfo({ ...userInfo, company: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div
          className={cn(
            "flex lg:justify-between lg:flex-row flex-col  lg:max-w-[1102px] mx-auto",
            currentStep === 5 ? "items-center" : "items-end"
          )}
        >
          {currentStep == 5 && (
            <div className="flex items-start gap-1 sm:w-[360px] w-[320px] lg:w-1/2 max-lg:mx-auto">
              <label
                htmlFor="radio"
                className={cn(
                  "appearance-none w-6 h-6 bg-[rgba(50,119,222,0.08)] flex-shrink-0 text-white border border-[rgba(50,119,222,0.16)] rounded-md hover:border-blue-800 hover:bg-blue-800 focus:outline-none cursor-pointer",
                  agree && "bg-blue-800"
                )}
              >
                <input
                  type="checkbox"
                  name="option"
                  value="yes"
                  id="radio"
                  checked={agree}
                  onChange={() => setAgree((prev) => !prev)} // Toggle state
                  className="hidden"
                />

                {/* <div
                  className={cn(
                    "group w-8 h-8 mr-3 flex  items-center justify-center border rounded-full flex-shrink-0 border-[rgba(50,119,222,0.16)] bg-[#030E21] group-hover:bg-[#3276DE] transition-all duration-500",
                    selectedOption === "project" && "bg-[#3276DE]"
                  )}
                > */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="16"
                  viewBox="0 0 18 16"
                  fill="none"
                  className={cn(
                    "text-base hidden group-hover:block h-4 text-white",
                    agree && "block ms-[2px] mt-[3px]"
                  )}
                >
                  <path
                    d="M1.5 8.75L7.5 14.75L16.5 1.25"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </label>

              <p
                role="button"
                onClick={() => setAgree((prev) => !prev)}
                className="font-regular text-[14px] max-sm:text-[12px] whitespace-nowrap"
              >
                You agree to our friendly{" "}
                <Link
                  href="/privacy-policy"
                  className="text-blue-500 underline text-[14px] max-sm:text-[12px] font-medium"
                >
                  privacy policy
                </Link>{" "}
              </p>
            </div>
          )}

          <div
            className={cn(
              "flex justify-end my-3 w-full",
              currentStep === 5 && "sm:w-[360px] max-lg:justify-between"
            )}
          >
            {currentStep > 1 && (
              <button
                onClick={handlePrev}
                className="group uppercase font-medium hover:text-white flex items-center px-5 py-2 hover:bg-[rgba(50,119,222,0.08)] bg-[rgba(50,119,222,0.02)] text-white text-base rounded-full  transition"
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
                className="group uppercase font-medium hover:text-white flex items-center px-5 py-2 ml-4 bg-white text-gray-700 rounded-full hover:bg-transparent border hover:border-gray-500 transition"
              >
                Next
                <div className="group ml-1 -mt-2 relative inline-flex items-center overflow-hidden">
                  <FiArrowRight className="relative text-md mt-2 left-2 group-hover:left-8 transition-all duration-300 ease-out" />
                  <FiArrowRight className="relative text-md mt-2 -left-8 group-hover:-left-2 transition-all duration-300 ease-out" />
                </div>
              </button>
            )}
            {currentStep == 5 && (
              <button
                type="submit"
                onClick={handleSubmit}
                className="group uppercase font-medium hover:text-white flex items-center gap-3 px-5 py-2 ml-4 bg-white text-gray-700 rounded-full hover:bg-transparent border hover:border-gray-500 transition"
              >
                Submit
                <AiOutlineCheck className="text-base" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
