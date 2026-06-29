import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import './style.css';
import StarsBackground from './components/StarsBackground.js';
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx"
import RheaAssistant from "./components/RheaAssistant.jsx";

function App() {
  return (
    <>
      <StarsBackground />
 
      <section className="hero-section">
        <section className="top-section">
          <Navbar />
        </section>
        <Hero id="home"/>
        <About id="about"/>
        <Skills />
        <Experience />
        <Projects id="projects"/>
        <Contact id="contact"/>
        <Footer />
        <RheaAssistant />
      </section>
    </>
  );
}

export default App;



