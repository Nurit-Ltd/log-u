"use client";

import { categories } from "@/data/home";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import dotnet from "../../../../public/asp.net.png";
import golang from "../../../../public/golang.png";
import java from "../../../../public/java.png";
import Nodejs from "../../../../public/Nodejs.png";
import python from "../../../../public/python.png";

// Technology category tabs

const TechnologiesSection = () => {
  const [activeCategory, setActiveCategory] = useState("backend");

  return (
    <div className="w-full py-16 xl:py-32">
      <div className="flex flex-col lg:justify-between lg:flex-row lg:items-start gap-2">
        <div className="lg:w-[35%] xl:w-1/2 w-full mb-8 lg:mb-0">
          <h2 className="xl:text-5xl text-4xl font-normal text-white ">
            Technologies We Work With
          </h2>
        </div>
        <div className="lg:w-[65%] xl:w-1/2 w-full">
          <div className="flex w-full flex-col">
            <div className="flex max-[535px]:overflow-x-auto max-[553px]:whitespace-nowrap gap-x-4 lg:gap-8 w-full border-b-2 border-[#0B1F3F] mb-12 relative max-[553px]:scrollbar-hide overflow-y-visible">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    `text-lg uppercase tracking-wide transition-colors relative pb-4`,
                    {
                      "text-white font-medium": activeCategory === category.id,
                      "text-gray-400 hover:text-gray-200":
                        activeCategory !== category.id,
                    }
                  )}
                >
                  {category.label}
                  <div
                    className={cn(
                      "absolute -bottom-[2.5px] left-0 w-full h-[4px] rounded-full transition-all duration-300",
                      {
                        "bg-primary ": activeCategory === category.id,
                        "bg-transparent": activeCategory !== category.id,
                      }
                    )}
                  />
                </button>
              ))}
            </div>

            {/* Technologies logos */}
            <div className="w-full">
              {activeCategory === "backend" && (
                <div className="grid grid-cols-3 items-center md:grid-cols-4 lg:grid-cols-5 gap-5 2xl:gap-8 w-full">
                  <div className="w-[100px] 2xl:w-[120px] justify-self-center">
                    <Image
                      src={Nodejs}
                      alt="Node.js"
                      height={70}
                      className="object-contain"
                    />
                  </div>
                  <div className="w-[100px] 2xl:w-[120px] justify-self-center">
                    <Image
                      src={python}
                      alt="Python"
                      height={70}
                      className="object-contain"
                    />
                  </div>
                  <div className="w-[100px] 2xl:w-[120px] justify-self-center">
                    <Image
                      src={java}
                      alt="Java"
                      height={70}
                      className="object-contain"
                    />
                  </div>
                  <div className="w-[100px] 2xl:w-[120px] justify-self-center">
                    <Image
                      src={dotnet}
                      alt=".NET"
                      height={70}
                      className="object-contain"
                    />
                  </div>
                  <div className="w-[100px] 2xl:w-[120px] justify-self-center">
                    <Image
                      src={golang}
                      alt="Golang"
                      height={70}
                      className="object-contain"
                    />
                  </div>
                </div>
              )}
              {activeCategory === "frontend" && (
                <div className="flex gap-5 2xl:gap-8">
                  <div className="w-[100px] 2xl:w-[120px]">
                    <Image
                      src={Nodejs}
                      alt="Node.js"
                      height={70}
                      className="object-contain"
                    />
                  </div>
                  <div className="w-[100px] 2xl:w-[120px]">
                    <Image
                      src={python}
                      alt="Node.js"
                      width={120}
                      height={70}
                      className="object-contain"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnologiesSection;
