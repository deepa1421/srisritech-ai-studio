import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import CaseStudies from "@/components/CaseStudies";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Sribot from "@/components/Sribot";
import LeadFormPopup from "@/components/LeadFormPopup";
import ParticleBackground from "@/components/ParticleBackground";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Sribot />
        <CaseStudies />
        <TechStack />
        <Contact />
      </main>
      <Footer />
      <LeadFormPopup />
    </div>
  );
};

export default Index;
