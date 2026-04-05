import { useEffect } from "react";
import Cursor from "@/components/Cursor";
import ParticleCanvas from "@/components/ui/ParticleCanvas";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TechCapability from "@/components/TechCapability";
import ClientImpact from "@/components/ClientImpact";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  // Global scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] overflow-x-hidden">
      {/* Custom cursor */}
      <Cursor />

      {/* Animated particle neural network background */}
      <ParticleCanvas />

      {/* Global ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400/3 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-500/3 rounded-full blur-[120px]" />
      </div>

      {/* Page content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Services />
        <TechCapability />
        <ClientImpact />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
