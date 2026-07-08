import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PainPoints from "./components/PainPoints";
import SolutionFlow from "./components/SolutionFlow";
import HowItWorks from "./components/HowItWorks";
import Benefits from "./components/Benefits";
import Services from "./components/Services";
import Differentiators from "./components/Differentiators";
import SocialProof from "./components/SocialProof";
import AboutFounder from "./components/AboutFounder";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="relative min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-blue-500 selection:text-white antialiased overflow-x-hidden">
      {/* Glow highlight for the whole page (subtle ambient background) */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />

      {/* FIXED NAVIGATION */}
      <Navbar />

      {/* SECTIONS */}
      <main>
        {/* 1. HERO SECTION */}
        <Hero />

        {/* 2. PAIN (DOR) SECTION */}
        <PainPoints />

        {/* 3. SOLUTION (SOLUÇÃO) SECTION */}
        <SolutionFlow />

        {/* 4. HOW IT WORKS (COMO FUNCIONA) SECTION */}
        <HowItWorks />

        {/* 5. BENEFITS (BENEFÍCIOS) SECTION */}
        <Benefits />

        {/* 6. SERVICES (SERVIÇOS) SECTION */}
        <Services />

        {/* 7. DIFFERENTIATORS (DIFERENCIAIS) SECTION */}
        <Differentiators />

        {/* 8. SOCIAL PROOF (PROVA SOCIAL) SECTION */}
        <SocialProof />

        {/* 8.5. ABOUT FOUNDER SECTION */}
        <AboutFounder />

        {/* 9. FAQ SECTION */}
        <FAQ />

        {/* 10. FINAL CTA & 11. FOOTER SECTION */}
        <FinalCTA />
      </main>

      {/* FLOATING WHATSAPP WIDGET & TRIGGERED POPUP */}
      <FloatingWhatsApp />
    </div>
  );
}

