import Hero from "../components/gym/Hero";
import About from "../components/gym/About";
import Services from "../components/gym/Services";
import CTA from "../components/gym/CTA";
import Contact from "../components/gym/Contact";
import Footer from "../components/gym/Footer";
import Navbar from "../components/gym/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
