import Image from "next/image";
import BannerLogo from "../../../../public/BannerLogo.png";

const HeroSection = () => {
  return (
    <section className="py-32">
    <div className="container_fluid">
      <div className=" flex items-center justify-center gap-8">

        <div className="  text-white">
          <h1 className="text-2xl lg:text-[30px] font-normal leading-7">
            From Vision to Reality, <br />
            <span className="text-pink-500 py-1">
              We Make It Happen
            </span>
          </h1>
          <p className="mt-4 text-[#F0F7FEB8] text-[21px] leading-6 mr-[814p]">
            You have the idea. We have the expertise. At <strong className="text-white font-bold">Log-U</strong>, we build and scale
            <strong className="text-white font-bold"> high-performance tech teams </strong > and deliver <strong className="text-white font-bold">turnkey software solutions</strong>
             that move your business forward.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 ">
            <button className="px-6 py-3 bg-white text-black font-medium rounded-full flex items-center hover:bg-gray-200 transition">
              SCALE YOUR TEAM →
            </button>
            <button className="px-6 py-3 bg-gray-800 text-white font-medium rounded-full flex items-center hover:bg-gray-700 transition">
              BUILD YOUR TECH →
            </button>
          </div>
        </div>

        <div>
          <Image 
            src={BannerLogo} 
            alt="" 

          />
        </div>
      </div>
    </div>
  </section>
  );
};

export default HeroSection;
