import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, HelpCircle, Activity, Globe, Cpu, Server, Shield } from 'lucide-react';
import Logo from './Logo';

export default function Hero({ setActiveView }) {
  const canvasRef = useRef(null);
  const [networkStats, setNetworkStats] = useState({
    bandwidth: 12.4,
    uptime: 99.998,
    activeAgents: 1420,
    threatsBlocked: 254102
  });

  // Animate statistics in the live dashboard
  useEffect(() => {
    const interval = setInterval(() => {
      setNetworkStats(prev => ({
        bandwidth: +(prev.bandwidth + (Math.random() * 0.4 - 0.2)).toFixed(2),
        uptime: +(99.99 + (Math.random() * 0.009)).toFixed(3),
        activeAgents: prev.activeAgents + Math.floor(Math.random() * 5 - 2),
        threatsBlocked: prev.threatsBlocked + Math.floor(Math.random() * 3 + 1)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Network Connectivity Animated Canvas Background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const particles = [];
    const maxParticles = 80;
    const connectionDist = 120;

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#38bdf8' : '#ffffff';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw a subtle radial gradient at the center
      const grad = ctx.createRadialGradient(width/2, height/2, 10, width/2, height/2, width*0.7);
      grad.addColorStop(0, 'rgba(0, 102, 179, 0.05)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });
      drawConnections();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden digital-grid bg-gray-950">
      {/* Background Interactive Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Futuristic Scanner Line */}
      <div className="scanner-line"></div>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-yofs-blue/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-yofs-blue-neon/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left: Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          {/* Status Badge */}
          <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-panel-light border border-yofs-blue-neon/30 hover:border-yofs-blue-neon transition-all duration-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yofs-blue-neon opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yofs-blue-neon"></span>
            </span>
            <span className="text-[11px] font-bold tracking-wider text-yofs-blue-neon uppercase flex items-center">
              24/7 AI Customer Support Online
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
            Empowering Businesses Through <br/>
            <span className="text-gradient-neon font-black">Smart Technology</span> & <span className="text-gradient-blue font-black">Telecommunications</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-300 max-w-xl font-light leading-relaxed">
            AI-Powered Telecommunications, Cloud Infrastructure, Cybersecurity, Data Analytics, Networking, Enterprise Solutions & Digital Transformation.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2 w-full sm:w-auto">
            <a 
              href="#services" 
              className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-yofs-blue hover:bg-yofs-blue-dark text-white font-semibold shadow-[0_4px_20px_rgba(0,102,179,0.3)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Get Started</span>
              <ArrowRight size={16} />
            </a>
            
            <button 
              onClick={() => setActiveView('booking')}
              className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl glass-panel text-white hover:bg-white/5 font-semibold transition-all duration-300 border border-white/10 hover:border-white/20 hover:-translate-y-0.5"
            >
              <Calendar size={16} className="text-yofs-blue-neon" />
              <span>Book Consultation</span>
            </button>
            
            <a 
              href="#contact" 
              className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl glass-panel text-gray-300 hover:text-white hover:bg-white/5 font-semibold transition-all duration-300 border border-white/10 hover:-translate-y-0.5"
            >
              <HelpCircle size={16} />
              <span>Contact Support</span>
            </a>
          </div>

          {/* System Badge */}
          <div className="flex items-center space-x-2.5 pt-4 text-xs text-gray-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span>AI Powered Live Support Active</span>
            <Activity size={14} className="text-yofs-blue-neon ml-2 animate-pulse-slow" />
            <span className="text-gray-500">|</span>
            <span className="text-gray-400">Node JS API Gateways: Operational</span>
          </div>
        </div>

        {/* Right: Interactive UI Dashboard Visuals */}
        <div className="lg:col-span-5 relative w-full">
          {/* Tech Graphic Container */}
          <div className="relative glass-panel rounded-3xl p-6 shadow-2xl border border-white/10 overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yofs-blue/10 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Live Indicator */}
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/5">
              <div className="flex items-center space-x-2">
                <Globe className="text-yofs-blue-neon animate-spin-slow w-5 h-5" />
                <span className="text-xs uppercase font-bold tracking-widest text-white">YOFS Live Network Node</span>
              </div>
              <span className="text-[10px] font-mono bg-yofs-blue/20 text-yofs-blue-neon px-2.5 py-1 rounded border border-yofs-blue-neon/20">
                ACTIVE_PORTAL_5000
              </span>
            </div>

            {/* Simulated Live Chart / Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/5 flex flex-col space-y-1">
                <div className="flex items-center space-x-1.5 text-gray-400 text-xs">
                  <Cpu size={14} className="text-yofs-blue-neon" />
                  <span>AI Core Sync</span>
                </div>
                <span className="text-xl font-mono font-semibold text-white">99.98%</span>
                <span className="text-[9px] text-green-400 font-medium">Sync: Optimal</span>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/5 flex flex-col space-y-1">
                <div className="flex items-center space-x-1.5 text-gray-400 text-xs">
                  <Activity size={14} className="text-yofs-blue-neon" />
                  <span>Bandwidth Flow</span>
                </div>
                <span className="text-xl font-mono font-semibold text-white">{networkStats.bandwidth} Gb/s</span>
                <span className="text-[9px] text-yofs-blue-neon font-medium">Fiber Optic Core</span>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/5 flex flex-col space-y-1">
                <div className="flex items-center space-x-1.5 text-gray-400 text-xs">
                  <Shield size={14} className="text-yofs-blue-neon" />
                  <span>Sec. Blocks</span>
                </div>
                <span className="text-xl font-mono font-semibold text-white">{networkStats.threatsBlocked.toLocaleString()}</span>
                <span className="text-[9px] text-green-400 font-medium">Real-time Deflector</span>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/5 flex flex-col space-y-1">
                <div className="flex items-center space-x-1.5 text-gray-400 text-xs">
                  <Server size={14} className="text-yofs-blue-neon" />
                  <span>Server Uptime</span>
                </div>
                <span className="text-xl font-mono font-semibold text-white">{networkStats.uptime}%</span>
                <span className="text-[9px] text-yofs-blue-neon font-medium">Cloud Redundant</span>
              </div>
            </div>

            {/* Bottom Graphic: World Globe Connectivity Preview */}
            <div className="mt-5 bg-slate-900/80 rounded-2xl p-4 border border-white/5 relative overflow-hidden flex flex-col items-center">
              <div className="w-full flex items-center justify-between text-xs text-gray-400 pb-2 mb-2 border-b border-white/5">
                <span>Enterprise Dashboard Preview</span>
                <span className="flex items-center space-x-1 text-green-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
                  <span>ONLINE</span>
                </span>
              </div>
              
              {/* Globe Logo inside Hero Dashboard */}
              <div className="py-2 flex flex-col items-center group">
                <Logo size="lg" variant="vertical" className="mb-2" />
              </div>
            </div>
          </div>
          
          {/* Subtle Outer Neon Ring Accent */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-yofs-blue to-yofs-blue-neon opacity-10 blur-xl group-hover:opacity-25 transition duration-1000 -z-10"></div>
        </div>
      </div>
    </section>
  );
}
