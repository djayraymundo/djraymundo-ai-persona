import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <Navigation />
    <main>
      <Hero />
      <Services />
      <Work />
      <Process />
      <TechStack />
      <About />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
