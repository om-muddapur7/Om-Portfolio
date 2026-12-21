import { useEffect } from 'react';
import Navbar from './layout/Navbar.jsx';
import Footer from './layout/Footer.jsx';
import IconLibrary from './components/IconLibrary.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Projects from './sections/Projects.jsx';
import Experience from './sections/Experience.jsx';
import Education from './sections/Education.jsx';
import Contact from './sections/Contact.jsx';
import { setupPortfolioEffects } from './portfolioEffects.js';

export default function App() {
  useEffect(setupPortfolioEffects, []);

  return (
    <>
      <IconLibrary />
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <canvas className="cursor-particles" aria-hidden="true" hidden />
    </>
  );
}
