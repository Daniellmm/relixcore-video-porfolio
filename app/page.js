import SmoothScrollProvider from "./components/SmoothScrollProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showreel from "./components/Showreel";
import Services from "./components/Services";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main>
        <Hero />
        <Showreel />
        <Services />
        <Process />
        <Testimonials />
        <CTA />
      </main>
    </SmoothScrollProvider>
  );
}
