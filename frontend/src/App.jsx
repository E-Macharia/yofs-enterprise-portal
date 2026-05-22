import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingPortal from './components/BookingPortal';
import ClientDashboard from './components/ClientDashboard';
import GidiChatbot from './components/GidiChatbot';
import Logo from './components/Logo';

export default function App() {
  const [activeView, setActiveView] = useState('landing'); // 'landing' | 'booking' | 'dashboard'
  const [bookingService, setBookingService] = useState('');
  
  // Futuristic Loading Splash Screen States
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loadMessage, setLoadMessage] = useState('Establishing secure SSL handshake...');

  const loadMessages = [
    'Establishing secure SSL handshake...',
    'Resolving local Express server API node...',
    'Injecting SQLite client data mapping tables...',
    'Syncing Gidi Cognitive AI models...',
    'Syncing complete. Establishing visual interface...'
  ];

  // Splash Screen Simulator
  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8 + 3);
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setLoading(false), 300);
      }
      setLoadProgress(progress);

      // Change loading logs dynamically
      const msgIndex = Math.min(Math.floor(progress / 22), loadMessages.length - 1);
      setLoadMessage(loadMessages[msgIndex]);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-gray-950 flex flex-col items-center justify-center p-6 digital-grid select-none">
        {/* Animated Scanner line on Loading */}
        <div className="scanner-line"></div>
        
        <div className="max-w-md w-full text-center space-y-8 flex flex-col items-center animate-fade-in">
          {/* Logo with pulsing animation */}
          <Logo size="xl" variant="vertical" className="animate-pulse-slow" />
          
          <div className="w-full space-y-3 pt-6">
            {/* Progress bar wrapper */}
            <div className="w-full bg-slate-900 border border-white/5 h-2.5 rounded-full overflow-hidden relative">
              <div 
                className="fiber-glow-flow h-full rounded-full transition-all duration-100"
                style={{ width: `${loadProgress}%` }}
              ></div>
            </div>
            
            {/* Terminal logs message */}
            <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
              <span className="truncate">{loadMessage}</span>
              <span className="text-yofs-blue-neon font-bold">{loadProgress}%</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between selection:bg-yofs-blue selection:text-white">
      {/* Navigation header fixed on every layout */}
      <Navbar activeView={activeView} setActiveView={setActiveView} />

      {/* Main Content Layout router */}
      <main className="flex-grow">
        {activeView === 'landing' && (
          <>
            <Hero setActiveView={setActiveView} />
            <Services setActiveView={setActiveView} setBookingService={setBookingService} />
            <About />
            <Portfolio />
            <Testimonials />
            <Contact />
          </>
        )}

        {activeView === 'booking' && (
          <BookingPortal initialService={bookingService} />
        )}

        {activeView === 'dashboard' && (
          <ClientDashboard />
        )}
      </main>

      {/* Footer fixed on every layout */}
      <Footer setActiveView={setActiveView} />

      {/* Floating Gidi Chatbot Widget always active */}
      <GidiChatbot />
    </div>
  );
}
