import Button from "../../commoneComponent/Button";

const WhyChooseSection = () => {
  return (
    <section className="py-5">
      <div className="container_fluid">
        <div className="flex lg:flex-row flex-col justify-between items-center gap-3">
          <div>
            <Button>Why Choose Us</Button>

            <h1 className="mt-6 font-normal text-[40px] md:text-5xl text-[#F0F7FE] w-full max-w-[467px] leading-[100%]">
              Your Strategic Partner in Tech Excellence
            </h1>
            <p className="mt-8 font-normal text-lg lg:text-[21px] text-[#F0F7FEB8] w-full lg:max-w-[539px] leading-[150%]">
              At Log-U, we are more than just a tech consultancy—we are{" "}
              <span className="text-[#F0F7FE] font-bold px-1">
                your strategic partner in growth.
              </span>
              With a presence in{" "}
              <span className="text-[#F0F7FE] font-bold px-1">
                Portugal and Estonia,
              </span>
              we help businesses build high-performing tech teams and deliver
              world-class software solutions.
            </p>

            <p className="mt-24 font-normal text-[28px] lg:text-[32px] leading-[140%] text-[#F0F7FEB8] w-full lg:max-w-[699px]">
              At Log-U, our team isn’t just technically proficient—we bring{" "}
              <span className="font-bold px-1 text-[#8D2063]">
                senior-level expertise across both business and technology.
              </span>{" "}
              With years of experience, we don’t just write code—we{" "}
              <span className="font-bold px-1 text-[#3276DE]">
                understand the bigger picture
              </span>{" "}
              and help businesses scale strategically.
            </p>
          </div>

          <div className="lg:mt-0 mt-10">
            <div className="flex lg:flex-row flex-col items-center justify-center gap-x-4">
              <div className="flex flex-col justify-center gap-y-4">
                <div className="border border-[#071631] backdrop-blur-2xl bg-gradient-to-b from-[#05142C] to-[#030F22] p-10 lg:p-6 2xl:p-10  rounded-[32px] w-[380px] lg:w-[300px] 2xl:w-[380px]  h-[231px] stroke-[#3276DE] shadow-md">
                  <h3 className="text-[32px] font-bold text-[#F0F7FE]">
                    Excellence
                  </h3>
                  <p className="text-[#F0F7FEB8] font-normal text-[22px] leading-[140%] mt-8">
                    Delivering quality solutions with precision.
                  </p>
                </div>

                <div className="border border-[#071631] backdrop-blur-2xl  bg-gradient-to-b from-[#05142C] to-[#030F22] p-10 lg:p-6 2xl:p-10  rounded-[32px] w-[380px] lg:w-[300px] 2xl:w-[380px]  h-[231px] shadow-md">
                  <h3 className="text-[32px] font-bold text-[#F0F7FE]">
                    Innovation
                  </h3>
                  <p className="text-[#F0F7FEB8] font-normal text-[22px] leading-[140%] mt-8">
                    Leveraging the latest technologies to drive success.
                  </p>
                </div>
              </div>

              <div className="mt-4 lg:mt-0 border border-[#071631] backdrop-blur-2xl  bg-gradient-to-b from-[#05142C] to-[#030F22] p-10 lg:p-6 2xl:p-10  rounded-[32px] w-[380px] lg:w-[300px] 2xl:w-[380px]  h-[231px] shadow-md">
                <h3 className="text-[32px] font-bold text-[#F0F7FE]">
                  Integrity
                </h3>
                <p className="text-[#F0F7FEB8] font-normal text-[22px] leading-[140%] mt-8">
                  Honesty is at the heart of our brand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
