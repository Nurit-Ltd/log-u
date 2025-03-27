import  Button  from "../../commoneComponent/Button";

const WhyChooseSection = () => {
  return (
    <section className="py-5">
      <div className="container_fluid">
        <div className="flex justify-between items-center">
          <div>
            <Button>
               Why Choose Us
            </Button>
            
            <h1 className="font-normal text-5xl text-[#F0F7FE] w-full max-w-[467px] leading-[100%]">
              Your Strategic Partner in Tech Excellence
            </h1>
            <p className="mt-8 font-normal text-[21px] text-[#F0F7FEB8] w-full max-w-[539px] leading-[150%]">
                At Log-U, we are more than just a tech consultancy—we are <span className="text-[#F0F7FE] font-bold px-1"> your strategic partner in growth.</span> 
                With a presence in <span className="text-[#F0F7FE] font-bold px-1">Portugal and Estonia,</span>we help businesses build high-performing tech teams
                and deliver world-class software solutions.
            </p>

            <p className="mt-16 font-normal text-[32px] leading-[140%] text-[#F0F7FEB8] w-full max-w-[699px]">
              At Log-U, our team isn’t just technically proficient—we bring <span className="font-bold px-1 text-[#8D2063]">senior-level expertise across
              both business and technology.</span> With years of experience, we don’t just write code—we <span className="font-bold px-1 text-[#3276DE]">understand 
              the bigger picture</span> and help businesses scale strategically.
            </p>
          </div>

          <div>
              <div className="flex items-center justify-center gap-x-4">
                <div className="flex flex-col justify-center gap-y-4">
                    <div className="border border-[#071631] backdrop-blur-2xl  bg-gradient-to-b from-[#05142C] to-[#030F22] p-16 rounded-2xl w-[350px] h-[231px] shadow-md">
                      <h3 className="text-xl font-bold mb-2 text-[#F0F7FE]">Excellence</h3>
                      <p className="text-gray-400">Delivering quality solutions with precision.</p>
                    </div>

                      <div className="bg-[#161B22] text-white p-16 rounded-2xl w-[350px] h-[231px] shadow-md">
                        <h3 className="text-xl font-bold mb-2">Innovation</h3>
                        <p className="text-gray-400">Leveraging the latest technologies to drive success.</p>
                      </div>
                </div>

                <div className="bg-[#161B22] text-white p-16 rounded-2xl w-[350px] h-[231px] shadow-md">
                  <h3 className="text-xl font-bold mb-2">Integrity</h3>
                  <p className="text-gray-400">Honesty is at the heart of our brand.</p>
                </div>
              </div>

          </div>
          
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
