import Navbar from "../components/navbar/Navbar";
import Hero from "../components/hero/Hero";
import About from "../components/about/About";
 import Projects from "../components/projects/Projecta";
//import Timeline from "../components/timeline/Timelne";
import Achievements from "../components/achievements/Achievements";
//import Contact from "../components/contact/Contact";
import Footer from "../components/footer/Footer";
import MagicCore from "../components/Magiccore/MagicCore";
import MagicPortal from "../components/Magicportal/MagicPortal";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <MagicCore />
     <Projects /> 
      
      <Achievements />
      <MagicPortal />
      <Footer />
    </>
  );
}
