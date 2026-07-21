import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BestSeller from "@/components/BestSeller";
import ProductGrid from "@/components/ProductGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BestSeller />
      <ProductGrid />
      <WhyChooseUs />
      <About />
      <FAQ />
      <ContactSection />
      <Footer />
    </>
  );
}