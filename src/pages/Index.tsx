import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <Navigation />
    <main>
      <Hero />
      <Work />
      <About />
      <Services />
      <TechStack />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
