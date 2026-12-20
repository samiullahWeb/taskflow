
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/features/Hero";
import Features from "@/components/features/Features";
import HowItWorks from "@/components/features/HowItWorks";
import Pricing from "@/components/features/Pricing";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
      </main>

      <Footer />
    </>
  );
}
