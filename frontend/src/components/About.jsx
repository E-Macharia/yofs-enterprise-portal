import React, { useState, useEffect } from 'react';
import { Target, Eye, Heart, CheckCircle2, Globe2 } from 'lucide-react';

export default function About() {
  const [stats, setStats] = useState({
    clients: 0,
    countries: 0,
    uptime: 0,
    projects: 0
  });

  // Animated counters when section is scrolled into view or loaded
  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setStats({
        clients: Math.min(Math.floor((520 / steps) * step), 520),
        countries: Math.min(Math.floor((28 / steps) * step), 28),
        uptime: +(Math.min((99.999 / steps) * step, 99.999)).toFixed(3),
        projects: Math.min(Math.floor((1250 / steps) * step), 1250)
      });

      if (step >= steps) {
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  const values = [
    {
      title: 'Our Mission',
      desc: 'To pioneer advanced technology architectures and cognitive AI models that fuel operational agility and secure infrastructure scaling for enterprises worldwide.',
      icon: Target
    },
    {
      title: 'Our Vision',
      desc: 'To establish YOFS as the global benchmark for secure digital infrastructure and cognitive AI interfaces that empower communities through smart technology.',
      icon: Eye
    },
    {
      title: 'Our Core Values',
      desc: 'Precision, Security, Constant Innovation, Client Centricity, and Collaborative Stewardship shape every piece of software and infrastructure we construct.',
      icon: Heart
    }
  ];

  const benefits = [
    'Zero-Downtime Telecommunications Redundancy',
    'Enterprise-Grade Zero-Trust Security Protocols',
    'Tailor-Made Cognitive AI Agent Systems',
    'Real-time Multi-Cloud Data Analytics Pipelines',
    'Symmetric Fiber Optic Connectivity Integration',
    '24/7 Autonomic Support Routing via Gidi'
  ];

  // SVG coordinates for global reach nodes (World Map)
  const mapNodes = [
    { name: 'New York Office', x: 230, y: 130 },
    { name: 'London HQ Link', x: 440, y: 100 },
    { name: 'Nairobi Telehub', x: 530, y: 220 },
    { name: 'Tokyo Node', x: 780, y: 140 },
    { name: 'Sydney Hub', x: 820, y: 290 },
    { name: 'Cape Town Link', x: 480, y: 280 }
  ];

  const [activeNode, setActiveNode] = useState(null);

  return (
    <section id="about" className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-yofs-blue/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-20">
        
        {/* Row 1: Who We Are & Counters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-yofs-blue/10 border border-yofs-blue-neon/20">
              <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon"></span>
              <span className="text-[10px] font-bold tracking-widest text-yofs-blue-neon uppercase">Corporate DNA</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              Global Innovators in <br/>Telecommunications & AI
            </h2>
            <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed">
              YOFS was founded to bridge the gap between high-speed physical network infrastructures and intelligent cognitive software layers. We design, deploy, and manage secure enterprise systems, combining high-speed fiber internet, redundant cloud virtual servers, and custom-trained AI solutions for modern corporations.
            </p>
            
            {/* Why Choose Us checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-start space-x-2.5">
                  <CheckCircle2 size={16} className="text-yofs-blue-neon mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-300 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl flex flex-col justify-center text-center glass-panel">
              <span className="text-3xl sm:text-4xl font-display font-extrabold text-yofs-blue-neon">{stats.clients}+</span>
              <span className="text-xs text-gray-400 font-medium mt-1">Enterprise Clients</span>
            </div>
            <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl flex flex-col justify-center text-center glass-panel">
              <span className="text-3xl sm:text-4xl font-display font-extrabold text-white">{stats.countries}</span>
              <span className="text-xs text-gray-400 font-medium mt-1">Countries Connected</span>
            </div>
            <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl flex flex-col justify-center text-center glass-panel">
              <span className="text-3xl sm:text-4xl font-display font-extrabold text-white">{stats.uptime}%</span>
              <span className="text-xs text-gray-400 font-medium mt-1">Network SLA Uptime</span>
            </div>
            <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl flex flex-col justify-center text-center glass-panel">
              <span className="text-3xl sm:text-4xl font-display font-extrabold text-yofs-blue-neon">{stats.projects}+</span>
              <span className="text-xs text-gray-400 font-medium mt-1">Solutions Deployed</span>
            </div>
          </div>
        </div>

        {/* Row 2: Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div key={i} className="glass-panel rounded-2xl p-6 space-y-4 hover:border-yofs-blue-neon/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-yofs-blue/10 border border-yofs-blue-neon/20 flex items-center justify-center text-yofs-blue-neon">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-white">{v.title}</h3>
                <p className="text-gray-400 font-light text-xs leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Row 3: Global Reach Visualization */}
        <div className="space-y-6 pt-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-white flex items-center justify-center space-x-2">
              <Globe2 className="text-yofs-blue-neon animate-pulse" size={22} />
              <span>Our Global Network Footprint</span>
            </h3>
            <p className="text-gray-400 font-light text-xs">
              Hover over or click nodes on our virtual world map to inspect YOFS core fiber gateways and cloud redundancy nodes.
            </p>
          </div>

          <div className="relative glass-panel rounded-3xl p-4 overflow-hidden border border-white/10 flex items-center justify-center bg-slate-950/80">
            {/* World Map SVG Graphic */}
            <svg 
              className="w-full h-auto max-w-4xl opacity-80" 
              viewBox="0 0 1000 400" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Fake abstract world outlines (paths of major continents represented simplistically) */}
              <g fill="#1e293b" opacity="0.3" stroke="#334155" strokeWidth="0.5">
                {/* North America */}
                <path d="M100,50 L250,50 L320,150 L200,200 L120,120 Z" />
                {/* South America */}
                <path d="M220,200 L270,220 L300,320 L270,380 L230,300 Z" />
                {/* Eurasia / Africa */}
                <path d="M380,50 L680,40 L780,180 L620,220 L580,320 L480,320 L480,220 L380,180 Z" />
                {/* Australia */}
                <path d="M780,260 L860,260 L880,320 L800,340 Z" />
              </g>

              {/* Connecting Fiber Lines */}
              <g stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1" strokeDasharray="5,5">
                <line x1="230" y1="130" x2="440" y2="100" />
                <line x1="440" y1="100" x2="530" y2="220" />
                <line x1="530" y1="220" x2="480" y2="280" />
                <line x1="530" y1="220" x2="780" y2="140" />
                <line x1="780" y1="140" x2="820" y2="290" />
                <line x1="820" y1="290" x2="530" y2="220" />
                <line x1="230" y1="130" x2="530" y2="220" />
              </g>

              {/* Pulsing highlights for Active Nodes */}
              {mapNodes.map((node, i) => (
                <g 
                  key={i}
                  className="cursor-pointer group"
                  onMouseEnter={() => setActiveNode(node)}
                  onMouseLeave={() => setActiveNode(null)}
                  onClick={() => setActiveNode(node)}
                >
                  {/* Outer Pulsing Aura */}
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r="8" 
                    fill="#38bdf8" 
                    opacity="0.4"
                    className="animate-ping"
                  />
                  {/* Core Node Dot */}
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r="4" 
                    fill={activeNode?.name === node.name ? '#ffffff' : '#0066B3'} 
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                  />
                </g>
              ))}
            </svg>

            {/* Float details panel on Node hover */}
            {activeNode && (
              <div className="absolute bottom-6 left-6 glass-panel border border-yofs-blue-neon/40 px-4 py-2.5 rounded-xl shadow-xl animate-fade-in">
                <span className="text-[9px] uppercase tracking-widest text-yofs-blue-neon font-mono font-bold">Node Telemetry</span>
                <h4 className="text-xs font-bold text-white mt-0.5">{activeNode.name}</h4>
                <div className="flex items-center space-x-2 text-[10px] text-gray-400 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <span>Ping: 14ms | Load: 34%</span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
