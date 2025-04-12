import Configurator from "@/components/screens/home/contactfromSection";
import MeetSection from "@/components/screens/home/meetSection";
import ProjectSection from "@/components/screens/home/projectSection";
import WhyChooseSection from "@/components/screens/home/why-choose";
import ServiceLists from "@/components/screens/services/service-lists";
import Aboutservice from "@/components/screens/services/servicesection/Aboutservice";
import ServiceHero from "@/components/screens/services/servicesection/ServiceHero";

const ServicesPage = () => {
  return (
    <>
      <ServiceHero />
      <Aboutservice />
      <WhyChooseSection />
      <ServiceLists />
      <ProjectSection />
      <Configurator />
      <MeetSection />
    </>
  );
};

export default ServicesPage;
