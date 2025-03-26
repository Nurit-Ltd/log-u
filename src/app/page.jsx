import HeroSection from "@/components/screens/home/hero";
import WhyChooseSection from "@/components/screens/home/why-choose";

const HomePage = () => {
  return (
    <>
      {" "}
      <h1 className="text-3xl font-bold underline text-center py-5">
        Scalable Tech Solutions for Your Business Growth
      </h1>
      <HeroSection />
      <WhyChooseSection />
    </>
  );
};

export default HomePage;
