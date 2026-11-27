// Importing the useState hook from React to manage component state
import { useState } from 'react';

// Importing custom components
import ParticleText from './components/ParticleText';
import ChatWindow from './components/ChatWindow';
import ShinyText from './components/ShinyText';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';

// Importing global styles
import './index.css';

function App() {
  // State to control whether the chat window is open or closed (default is false)
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    // Main container: takes full viewport height, relative positioning for absolute children, hides overflow
    <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'clip' }}>
      <Navbar />
      
      {/* HERO SECTION: Holds the particle animation and main introduction */}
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
            repelRadius={125}
            trigger="mount"
            fontSize="clamp(2.5rem, 8vw, 6rem)"
            fontWeight={900}
            glow={false}
          />
        </div>
        
        {/* 2. Main Heading (Shiny Text Effect) */}
        <div style={{ marginTop: 'auto', paddingBottom: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)' }}>
            <ShinyText
              text="Javohir Abduvohidov"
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
              marginTop: '8px',
              fontSize: '0.9rem',
              letterSpacing: '2px',
            }}
          >
            Frontend Programmer
          </p>
        </div>
      </div>

      <About />
      <Skills />
      <Projects onOpenChat={() => setIsChatOpen(true)} />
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