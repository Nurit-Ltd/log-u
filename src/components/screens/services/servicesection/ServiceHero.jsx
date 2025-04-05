import Button from "@/components/commoneComponent/Button";

const ServiceHero = () => {
  return (
    <section className="h-[calc(100vh-100px)] flex items-center justify-center">
      <div>
        <div className="space-y-6">
          <div className="flex items-center justify-center">
            <Button>Team Extension</Button>
          </div>
          <div className="max-w-[822px] mx-auto space-y-12">
            <h2 className="text-[48px] lg:text-[80px] font-normal leading-[100%] text-[#F0F7FE] text-center">
              Talented Software Engineers,{" "}
              <span className="text-[#3276DE]">Top-Notch IT Consulting</span>
            </h2>

            <p className="text-[#F0F7FEB8] text-[21px] font-normal leading-[150%] text-center">
              We're unlocking businesses' full potential with IT consulting and
              staff augmentation. Our dedicated teams guarantee quality
              solutions that generate results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
