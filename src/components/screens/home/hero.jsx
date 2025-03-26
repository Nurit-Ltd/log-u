import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="py-32">
      <div className="container_fluid">
        <div className=" flex items-center justify-between">

          <div className="  text-white">
            <h1 className="text-4xl md:text-5xl font-semibold">
              From Vision to Reality, <br />
              <span className="text-pink-500">
                We Make It Happen
              </span>
            </h1>
            <p className="mt-4 text-gray-300">
              You have the idea. We have the expertise. At <strong>Log-U</strong>, we build and scale
              <strong> high-performance tech teams </strong> and deliver <strong>turnkey software solutions</strong>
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

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
