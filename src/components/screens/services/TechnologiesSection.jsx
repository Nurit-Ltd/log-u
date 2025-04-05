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
    <section className="w-full py-16 xl:py-32">
      <div className="flex flex-col xl:flex-row items-center lg:gap-x-56 gap-x-0">
        <h2 className="text-5xl font-normal text-white mb-10">
          Technologies We Work With
        </h2>

        <div className="flex flex-col">
          <div className="relative w-fit">
            <div className="flex  flex-wrap gap-4 lg:gap-8 w-full border-b-2 border-[#0B1F3F] mb-12 relative">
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
          </div>

          {/* Technologies logos */}
          <div className="flex items-center gap-8">
            {activeCategory === "backend" && (
              <div className="flex flex-wrap items-center gap-8">
                <Image
                  src={Nodejs}
                  alt="Node.js"
                  width={120}
                  height={70}
                  className="object-contain"
                />
                <Image
                  src={python}
                  alt="Python"
                  width={120}
                  height={70}
                  className="object-contain"
                />
                <Image
                  src={java}
                  alt="Java"
                  width={90}
                  height={70}
                  className="object-contain"
                />
                <Image
                  src={dotnet}
                  alt=".NET"
                  width={120}
                  height={70}
                  className="object-contain"
                />
                <Image
                  src={golang}
                  alt="Golang"
                  width={120}
                  height={70}
                  className="object-contain"
                />
              </div>
            )}
            {activeCategory === "frontend" && (
              <div className="space-x-8 flex">
                <Image
                  src={Nodejs}
                  alt="Node.js"
                  width={120}
                  height={70}
                  className="object-contain"
                />
                <Image
                  src={python}
                  alt="Node.js"
                  width={120}
                  height={70}
                  className="object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
