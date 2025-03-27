import HeroSection from "@/components/screens/home/Hero";
import WhyChooseSection from "@/components/screens/home/why-choose";
import ServiceLists from "@/components/screens/services/service-lists";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <ServiceLists />
    </>
  );
};

export default HomePage;
