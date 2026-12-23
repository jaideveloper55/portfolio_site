import { ModeProvider } from "@/components/ModeProvider";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MotionLayer from "@/components/MotionLayer";
import FloatingContact from "@/components/FloatingContact";

export default function Home() {
  return (
    <ModeProvider>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MotionLayer />
      <FloatingContact />
    </ModeProvider>
  );
}
