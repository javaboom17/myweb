// Importing the useState hook from React to manage component state
import { useState } from 'react';

// Importing custom components
import ParticleText from './components/ParticleText';
import ChatWindow from './components/ChatWindow';
import ShinyText from './components/ShinyText';
import ScrollExpand from './components/ScrollExpand';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
// CHANGE THE IMAGE SOURCE HERE.
import scrollExpandImage from '../cat.jpg';

// Importing global styles
import './index.css';

// CHANGE THE SCROLL DISTANCE AND HOLD SETTINGS HERE.
const scrollDistance = 1.2;
const holdDistance = 0.35;

const scrollExpandConfig = {
  src: scrollExpandImage,
  // CHANGE THE IMAGE DESCRIPTION AND TITLE TEXT HERE.
  alt: 'An orange cat looking at the camera in a garage',
  title: 'EXPLORE',
  scrollHint: 'Scroll here to expand',
  // CHANGE THE SCROLL EXPANSION CONFIGURATION HERE.
  startWidth: 42,
  startHeight: 58,
  startRadius: 24,
  endRadius: 0,
  mediaZoom: 1.35,
  scrollDistance,
  holdDistance,
  smoothing: 0.1,
  overlayScrim: 0.45,
  useWindowScroll: true,
  enabled: true,
};

const scrollExpandSectionHeight =
  (1 + scrollDistance + holdDistance) * 100;

function App() {
  // State to control whether the chat window is open or closed (default is false)
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    // Main container: takes full viewport height, relative positioning for absolute children, hides overflow
    <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'clip' }}>
      <Navbar />
      
      {/* HERO SECTION: Holds the particle animation */}
      <div
        id="home"
        style={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 16px 24px',
        }}
      >
        
        {/* 1. WELCOME Animation (Particle Rain) */}
        <div
          style={{
            width: '100%',
            height: 'clamp(240px, 38vh, 320px)',
            transform: 'translateY(-60px)',
          }}
        >
          <ParticleText
            className="particle-text--expanded"
            text="WELCOME"
            particleSize={4}
            density={5}
            highlightColor="#3b82f6"
            highlightMode="motion"
            shape="circle"
            intro="rain"
            scatter={110}
            gatherDuration={1800}
            stagger={240}
            clickBurst
            burstStrength={2.5}
            pointerRepel={54}
            repelRadius={160}
            trigger="mount"
            fontSize="clamp(2.5rem, 8vw, 6rem)"
            fontWeight={900}
            glow={false}
          />
        </div>

      </div>

      {/* 2. Scroll-expanding image in the open space below WELCOME */}
      <section
        className="scroll-expand-section"
        aria-label="Scroll to expand the featured image"
        style={{ height: `${scrollExpandSectionHeight}vh` }}
      >
        <ScrollExpand {...scrollExpandConfig} style={{ height: '100%' }}>
          {/* CHANGE THE OVERLAY TEXT HERE. */}
          <h2>Building useful experiences for the web</h2>
          <p>Thoughtful design, brought to life with code.</p>
        </ScrollExpand>
      </section>

      {/* 3. Main Heading (Shiny Text Effect) */}
      <section
        className="scroll-expand-followup"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            textAlign: 'center',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <ShinyText
            text="Javohir"
            color="#b5b5b5"
            shineColor="#421596"
            speed={3.4}
            shineWidth={40}
            softness={0.8}
            trigger="loop"
            delay={0}
            angle={120}
            bands={1}
            glow={0.3}
            direction="left"
            easing="smooth"
            yoyo={false}
            followPointer={false}
            pauseOnHover={false}
            disabled={false}
          />
        </div>
        <p
          style={{
            color: '#888',
            marginTop: '15px',
            fontSize: 'clamp(1rem, 2vw, 1.5rem)',
            letterSpacing: '2px',
            textAlign: 'center',
            textTransform: 'uppercase',
          }}
        >
          Frontend Programmer
        </p>
      </section>

      <About />
      <Skills />
      <Projects onOpenChat={() => setIsChatOpen(true)} />
      <Contact />
      <Footer />

      {/* FLOATING ACTION BUTTON: Opens the chat window when clicked */}
      <button 
        onClick={() => setIsChatOpen(true)} // Sets the state to true to open the chat
        style={{
          position: 'fixed', bottom: '20px', right: '20px', // Sticks to the bottom right corner
          padding: '15px 25px', 
          borderRadius: '50px', // Makes the button pill-shaped
          backgroundColor: '#3b82f6', // Blue background color
          color: 'white', 
          border: 'none', 
          cursor: 'pointer', 
          fontSize: '16px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)' // Adds a subtle shadow for depth
        }}
      >
        AI Assistant 💬
      </button>

      {/* CONDITIONAL RENDERING: Renders the ChatWindow only if isChatOpen is true */}
      {isChatOpen && (
        // Passes a function to the onClose prop to allow closing the chat
        <ChatWindow onClose={() => setIsChatOpen(false)} />
      )}
      
    </div>
  );
}

export default App;