'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

// Technology category tabs
const categories = [
  { id: 'backend', label: 'BACKEND' },
  { id: 'frontend', label: 'FRONTEND' },
  { id: 'cloud', label: 'CLOUD' },
  { id: 'devops', label: 'DEVOPS' },
  { id: 'qa', label: 'QA & TESTING' },
];

const TechnologiesSection = () => {
  const [activeCategory, setActiveCategory] = useState('backend');

  return (
    <section className="w-full py-28">
      <div className="flex flex-col lg:flex-row items-center  gap-x-96">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
          Technologies We Work With
        </h2>

        {/* Category tabs */}
        <div>
          
          <div className="flex flex-wrap gap-2 md:gap-6 mb-8 border- border-[#0B1F3F]">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "pb-1 text-sm md:text-base text-gray-300 hover:text-white transition-colors relative  duration-500 ease-in-out",
                  activeCategory === category.id ? "border-b-2 border-blue-500 text-white font-medium transition-transform duration-500 ease-in-out" : ""
                )}
              >
                <div className='mt-2'>

                   {category.label}
                </div>

              </button>
            ))}
            <hr />
          </div>
          {/* <hr className='mb-16' /> */}
          
          {/* Technologies logos */}
          <div className="ml-24 flex flex-wrap items-center gap-x-8 md:gap-12">
            <div className="h-10 w-20 relative flex items-center justify-center">
              <img src="/lovable-uploads/d63b0f2f-ced0-49ea-82ef-aada6b43e990.png" alt="Technology Logos" className="opacity-0 w-full" />
              {activeCategory === 'backend' && (
                <>
                  <img src="/node.svg" alt="Node.js" className="h-8 md:h-10" />
                  <img src="/python.svg" alt="Python" className="h-8 md:h-10 ml-12" />
                  <img src="/java.svg" alt="Java" className="h-8 md:h-10 ml-12" />
                  <img src="/dotnet.svg" alt=".NET" className="h-8 md:h-10 ml-12" />
                  <img src="/go.svg" alt="Go" className="h-8 md:h-10 ml-12" />
                </>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TechnologiesSection;