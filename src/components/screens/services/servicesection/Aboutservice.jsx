const Aboutservice = () => {
  return (
    <div>
      <div className="bg-[radial-gradient(100%_100%_at_0%_0%,_#4A0D32_30%,_#7B2058_70%,_#4A0D32_90%)] text-white">
        <div className="container_fluid">
          <div className="py-16 lg:py-[128px] space-y-4 lg:space-y-6">
            <div className="w-fit h-[35px] flex items-center justify-center bg-[#8D2063] text-white px-6 py-2 rounded-full text-base font-semibold leading-[140%]">
              About Service
            </div>
            <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-5">
              {/* Left Side */}

              <div className="w-full lg:w-[40%] xl:max-w-[540px] space-y-8 lg:space-y-12">
                <h2 className="text-[40px] text-[#F0F7FE] lg:text-5xl leading-[100%]">
                  Scale Your Tech Team with Ease
                </h2>
                <p className="text-2xl lg:text-[32px]  leading-[140%] text-[#F0F7FEB8]">
                  IT Consulting solutions that align with your business goals
                </p>
              </div>

              {/* Right Side */}
              <div className="w-full lg:w-[60%] xl:max-w-[830px] space-y-8  xl:space-y-12">
                <p className="text-xl lg:text-[21px] leading-[140%] lg:leading-[150%] text-[#F0F7FE]">
                  Expanding your tech team doesn’t have to be a challenge. With
                  Log-U’s Team Extension service, you gain access to top-tier
                  talent without the hassle of recruitment, onboarding, or
                  management overhead. Our experts seamlessly integrate with
                  your in-house team, bringing the right skills and experience
                  to accelerate development, optimize workflows, and ensure
                  project success. Whether you need additional developers,
                  designers, or engineers, we provide the flexibility to scale
                  up or down as needed.
                </p>
                <p className="text-xl lg:text-[21px] leading-[140%] lg:leading-[150%] text-[#F0F7FE]">
                  By partnering with Log-U, you can reduce operational costs,
                  enhance productivity, and stay focused on what truly
                  matters—innovation and business growth. Our vetted
                  professionals are not just skilled coders; they understand
                  your industry, workflows, and goals, making them a valuable
                  extension of your team. With our hassle-free team
                  augmentation, you get the expertise you need, when you need
                  it, without long-term commitments or administrative burdens.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Aboutservice;
