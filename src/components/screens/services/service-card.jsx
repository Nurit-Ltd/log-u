import { services } from "@/data/home";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ServiceCard = () => {
  return (
    <div className="mt-10 xl:mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {services.map((service, id) => (
          <div
            key={id}
            className="w-full xl:max-w-[541px] box-border group bg-gradient-to-b from-[#05142C] to-[#030F22] hover:from-[#afc9f5] hover:to-[#3573E0] p-8 rounded-[32px] shadow-lg border border-[#0B1F42] transition-all ease-in-out duration-1000 cursor-pointer"
          >
            <h2 className="text-[32px] md:text-[28px] 2xl:text-[32px] font-semibold leading-[140%] text-[#F0F7FE] group-hover:text-black transition-colors duration-300 ease-in-out">
              {service.title}
            </h2>
            <p className="text-[#F0F7FEB8] group-hover:text-black max-sm:text-xl mt-4 text-2xl md:text-xl 2xl:text-2xl leading-[140%] font-normal h-32 transition-colors duration-300 ease-in-out">
              {service.description}
            </p>

            <div className="mt-12 flex items-center">
              <div className="h-[90px] max-sm:h-[70px] 2xl:h-[114px] w-full rounded-full relative bg-[#030E21] overflow-hidden box-border border border-[#0B1F42] group-hover:border-transparent transition-all ease-in-out duration-1000 cursor-pointer">
                <div
                  className="w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 ease-in-out"
                  style={{
                    backgroundImage: `url(${service.image})`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-1000 ease-in-out z-10">
                  <Link
                    href="#"
                    className="text-white max-sm:text-base text-lg uppercase font-medium"
                  >
                    View Service
                  </Link>
                </div>
                <Link
                  href={`/services/${service.title
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="w-14 h-14 cursor-pointer flex items-center justify-center rounded-full border backdrop-blur-xl border-[#0B1F42] text-[#F0F7FE] absolute top-1/2 -translate-y-1/2 left-[5%] z-10 transition-all duration-1000 ease-in-out group-hover:animate-moveArrow group-hover:left-[95%] group-hover:-translate-x-full group-hover:border-transparent"
                >
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceCard;
