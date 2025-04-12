import GradientBadge from "@/components/ui/gradient-badge";

const ServiceHero = () => {
  return (
    <section className="h-[840px] md:h-[calc(100vh-88px)] flex items-center justify-center relative">
      <div className="space-y-4 lg:space-y-6 px-4 lg:px-0 relative z-30">
        <div className="flex items-center justify-center">
          <GradientBadge>Team Extension</GradientBadge>
        </div>
        <div className="max-w-[480px] lg:max-w-[520px] xl:max-w-[822px] mx-auto space-y-8 lg:space-y-12">
          <h2 className="text-xs-custom text-[48px] xl:text-[60px] 2xl:text-[80px] font-normal  leading-[100%] text-[#F0F7FE] text-center">
            Talented Software Engineers,{" "}
            <span className="text-[#3276DE]">Top-Notch IT Consulting</span>
          </h2>

          <p className="text-[#F0F7FEB8] hero-xs-sub-text text-lg lg:text-[21px] font-normal leading-[140%] lg:leading-[150%] text-center">
            We're unlocking businesses' full potential with IT consulting and
            staff augmentation. Our dedicated teams guarantee quality solutions
            that generate results.
          </p>
        </div>
      </div>

      {/* for large screen */}
      <div className="absolute left-0 top-0 hidden md:block">
        <img
          src="/s-hero-top-line.svg"
          alt="s-hero-top"
          className="w-[200px] xl:w-[350px] 1700:w-[450px] 1850:w-auto"
        />
      </div>
      <div className="absolute right-0 bottom-0 hidden md:block">
        <img
          src="/s-hero-bottom-line.svg"
          alt="s-hero-bottom"
          className="w-[180px]  xl:w-[300px]  1700:w-[450px] 1850:w-auto"
        />
      </div>
      {/* small large screen */}
      <div className="absolute left-0 top-0  md:hidden">
        <img
          src="/top-line-service-sm.svg"
          alt="top-line-service-sm"
          className=""
        />
      </div>
      <div className="absolute right-0 bottom-0  md:hidden">
        <img
          src="/bottom-line-service-sm.svg"
          alt="bottom"
          className=""
        />
      </div>
    </section>
  );
};

export default ServiceHero;
