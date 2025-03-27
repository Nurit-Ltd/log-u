import Button from "@/components/commoneComponent/Button";
import ServiceCard from "./service-card";

const ServiceLists = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center">
          <Button>
            Our Services
          </Button>
          <h1 className="font-normal text-[40px] lg:text-5xl text-[#F0F7FE]  leading-[100%]  mt-4">
            Scalable Tech Solutions for Your Business Growth
          </h1>
          <p className="text-[21px] font-normal text-[#F0F7FEB8] leading-[150%] mt-4 max-w-[600px] ">
            At Log-U, we provide expert-driven, flexible tech solutions to help you scale seamlessly. Whether you need a dedicated team, project-based development, or full-cycle software solutions, we’ve got you covered.
          </p>
      </div>

      <ServiceCard />
    </div>
  );
};

export default ServiceLists;
