import React, { useState } from 'react';
import Logo from './Logo';
import { Github, Linkedin, Twitter, MessageSquare, ShieldCheck, Mail, Send } from 'lucide-react';

export default function Footer({ setActiveView }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  const quickLinks = [
    { name: 'Solutions Portal', view: 'landing', href: '#services' },
    { name: 'Corporate Profile', view: 'landing', href: '#about' },
    { name: 'Recent Deployments', view: 'landing', href: '#portfolio' },
    { name: 'Secure Client Hub', view: 'dashboard', href: '#' }
  ];

  const handleLinkClick = (link) => {
    setActiveView(link.view);
    if (link.view === 'landing') {
      setTimeout(() => {
        const element = document.querySelector(link.href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-950 text-gray-400 py-16 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-yofs-blue/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Col 1: Logo & Info */}
          <div className="md:col-span-4 space-y-4">
            <Logo variant="horizontal" size="md" />
            <p className="text-xs text-gray-500 font-light max-w-sm leading-relaxed pt-2">
              YOFS is a world-class IT and telecommunications solutions provider, delivering secure SD-WAN networks, multi-cloud clusters, and cognitive AI model systems to global enterprises.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-white/5 hover:border-yofs-blue-neon flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <Linkedin size={14} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-white/5 hover:border-yofs-blue-neon flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <Twitter size={14} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-white/5 hover:border-yofs-blue-neon flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <Github size={14} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-bold text-white tracking-widest">Enterprise Access</h4>
            <ul className="space-y-2.5 text-xs">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={() => handleLinkClick(link)}
                    className="hover:text-yofs-blue-neon transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services Short List */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs uppercase font-bold text-white tracking-widest">Technologies</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li>Fiber Optic Cabling</li>
              <li>SD-WAN WAN Routing</li>
              <li>VPS & Cloud Hosting</li>
              <li>Cognitive AI Agents</li>
              <li>Incident Response</li>
            </ul>
          </div>

          {/* Col 4: Newsletter Signup */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-bold text-white tracking-widest">Tech Briefings</h4>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              Subscribe to receive our security alerts, compliance summaries, and technology research bulletins.
            </p>
            {subscribed ? (
              <span className="block text-xs text-yofs-blue-neon font-medium">
                Email registered successfully!
              </span>
            ) : (
              <form onSubmit={handleSubscribe} className="relative w-full">
                <input
                  required
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-3.5 pr-10 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-2.5 top-2 text-yofs-blue-neon hover:text-white transition-colors"
                >
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-600 font-mono gap-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck size={12} className="text-yofs-blue-neon" />
            <span>Secure Enterprise Architecture 256-bit AES Encryption</span>
          </div>
          <div>
            <span>&copy; {new Date().getFullYear()} YOFS Technologies. All rights reserved.</span>
          </div>
          <div className="flex space-x-4">
            <a href="#privacy" className="hover:text-yofs-blue-neon transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-yofs-blue-neon transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
