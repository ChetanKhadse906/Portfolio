import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* 1. Preloader Screen */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <div className="relative min-h-screen bg-darkBg text-slate-100 selection:bg-primary-blue/30 selection:text-accent-blue overflow-hidden">


          {/* 3. Global Scroll Progress Tracker */}
          <ScrollProgress />

          {/* 4. Canvas-based background dynamic particle nodes */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <ParticlesBackground />
          </div>

          {/* 5. Sticky Responsive Navigation */}
          <Navbar />

          {/* 6. Section Sections */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Contact />
          </main>

          {/* 7. Footer section */}
          <Footer />

          {/* 8. Scroll back to top floating button */}
          <ScrollToTop />
        </div>
      )}
    </>
  );
}

export default App;
