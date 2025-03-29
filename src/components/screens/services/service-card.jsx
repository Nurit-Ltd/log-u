import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react'

const ServiceCard = () => {

  const services = [
    {
      id: 1,
      title: "Team Extension",
      description:
        "Minimize overhead, cut costs, and stay focused on innovation by outsourcing your tech needs to us.",
    },
    {
      id: 2,
      title: "Team-as-a-Service",
      description:
        "Your dedicated, on-demand tech team, ready to tackle any project.",
    },
    {
      id: 3,
      title: "Turnkey Projects",
      description:
        "Custom-built software solutions tailored to your business requirements.",
    },
  ];

  return (
    <div className='mt-20'>
      <div className=" flex items-center justify-center ">
        <div className='container mx-auto'>
          <div className="flex flex-col lg:flex-row justify-between items-center gap-5">
            {services.map((service, id) => (
              <div key={id} className="w-full max-w-[541px] group bg-gradient-to-b from-[#05142C] to-[#030F22] hover:from-[#afc9f5] hover:to-[#3573E0] p-8  rounded-[32px] shadow-lg border border-[#0B1F42] transition-al ease-in-out duration-500">
                <h2 className="text-[32px] font-semibold leading-[140%] text-[#F0F7FE] group-hover:text-black">
                  {service.title}
                </h2>
                <p className="text-[#F0F7FEB8] group-hover:text-black mt-4 text-2xl leading-[140%] font-normal h-32">
                {service.description}
                </p>

                <div className="mt-12 flex items-center group">
                  <button 
                    className="w-full flex items-center justify-between p-5 px-4 backdrop-blur-xl rounded-[999px] border border-[#0B1F42] group-hover:bg-white hover:bg-transparent transition relative"
                  >
                    {/* Hidden Image (Initially Hidden, Shown on Hover) */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[999px]"
                      style={{ backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc9APxkj0xClmrU3PpMZglHQkx446nQPG6lA&s')" }}
                    ></div>

                    <div 
                      className="w-14 h-14 flex items-center justify-center rounded-full border backdrop-blur-xl border-[#0B1F42] text-[#F0F7FE] transition-transform ease-in-out duration-300 group-hover:translate-x-[340px]"
                    >
                      <ArrowRight />
                    </div>
                  </button>
                </div>


              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceCard