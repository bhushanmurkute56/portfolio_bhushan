import Navbar from "./View/Navbar"
import HeroSection from './Component/HeroSection';
import AboutMe from './Component/AboutMe';
import Skills from "./Component/Skills";
import Projects from './Component/Projects';
import Footer from "./View/Footer";

function App() {
  return (
    <>
    <Navbar />
    <HeroSection />
    <AboutMe />
    <Skills />
    <Projects />
    <Footer />
    </>
  )
}

export default App;