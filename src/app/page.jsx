import HeroSection from "@/components/screens/home/Hero";
import WhyChooseSection from "@/components/screens/home/why-choose";
import ServiceLists from "@/components/screens/services/service-lists";
import ProjectSection from "@/components/screens/home/projectSection";
import ContactfromSection from "@/components/screens/home/contactfromSection";
import InnovationSection from "@/components/screens/home/innovationSection";
import MeetSection from "@/components/screens/home/meetSection";
const HomePage = () => {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <ServiceLists />
      <ProjectSection/>
      {/* <ContactfromSection/> */}
      {/* <InnovationSection/> */}
      {/* <MeetSection/> */}
    </>
  );
};

export default HomePage;
