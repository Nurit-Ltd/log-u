import HeroSection from "@/components/screens/home/Hero";
import WhyChooseSection from "@/components/screens/home/why-choose";
import ProjectSection from "@/components/screens/home/projectSection";
import ContactfromSection from "@/components/screens/home/contactfromSection";
const HomePage = () => {
  return (
    <>
      {" "}
      <HeroSection />
      <WhyChooseSection />
      <ProjectSection/>
      <ContactfromSection/>
    </>
  );
};

export default HomePage;
