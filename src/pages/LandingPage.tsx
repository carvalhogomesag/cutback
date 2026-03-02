import { Navbar } from "../components/layout/Navbar";
import { Hero } from "../components/sections/Hero";
import { Problem } from "../components/sections/Problem";
import { FinancialLoss } from "../components/sections/FinancialLoss";
import { HowItWorks } from "../components/sections/HowItWorks";
import { Results } from "../components/sections/Results";
import { Pricing } from "../components/sections/Pricing";
import { Guarantee } from "../components/sections/Guarantee";
import { Footer } from "../components/layout/Footer";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-green selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <Problem />
        <FinancialLoss />
        <HowItWorks />
        <Results />
        <Pricing />
        <Guarantee />
      </main>

      <Footer />

      {/* Fixed CTA for Mobile Devices */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <Link 
          to="/auth" 
          className="w-full bg-brand-green text-white py-4 rounded-xl font-bold shadow-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          Start Free Beta <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}