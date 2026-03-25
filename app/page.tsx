import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Equipment from "@/components/Equipment";
import Pricing from "@/components/Pricing";
import ComingSoon from "@/components/ComingSoon";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Programs />
      <Equipment />
      <Pricing />
      <ComingSoon />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
