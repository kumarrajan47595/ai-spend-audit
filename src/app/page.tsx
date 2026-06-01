import Image from "next/image";
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import ProblemSection from "../components/landing/ProblemSection";
import HowItWorks from "../components/landing/HowItWorks";
import Features from "../components/landing/Features";
import SavingsExample from "../components/landing/SavingsExample";
import FAQ from "../components/landing/FAQ";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <Features />
      <SavingsExample />
      <FAQ />
      <Footer />
    </div>
  );
}
