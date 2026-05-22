import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star, ShieldCheck, Trophy, Award } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'Chief Technology Officer',
      company: 'Millenia Limited',
      quote: 'YOFS completely revolutionized our communications infrastructure. The transition to their high-speed fiber backbone coupled with the Gidi AI assistant has reduced our customer wait times to zero and increased routing throughput by 200%.',
      rating: 5,
      metric: '35% OpEx Savings'
    },
    {
      name: 'Michael Chen',
      role: 'Director of Cloud Systems',
      company: 'JTL Communications',
      quote: 'Deploying our secure multi-cloud Kubernetes clusters with YOFS was a flawless experience. Their ongoing server management and real-time thread containment algorithms keep our services running at a 100% SLA rate.',
      rating: 5,
      metric: 'Zero Security Breaches'
    },
    {
      name: 'Elena Rostova',
      role: 'VP of Operations',
      company: 'Vanguard Retail',
      quote: 'The machine learning predictive models and dashboard systems developed by YOFS have completely automated our supply chain analytics. Their tech stack feels 5 years ahead of anything else on the market.',
      rating: 5,
      metric: '18% Inventory Optimization'
    }
  ];

  const partners = [
    'Vanguard Group', 'Apex Corp', 'Millenia Ltd', 'JTL Global', 'Cisco Systems', 'Amazon AWS'
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Auto-scroll testimonials
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Background lights */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yofs-blue/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-yofs-blue/10 border border-yofs-blue-neon/20">
            <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon"></span>
            <span className="text-[10px] font-bold tracking-widest text-yofs-blue-neon uppercase">Client Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Trusted by Enterprise Leaders
          </h2>
          <p className="text-gray-400 font-light text-sm sm:text-base">
            Read how global chief technology officers and corporate operations managers scale their systems and protect databases using YOFS architectures.
          </p>
        </div>

        {/* Testimonials Carousel Box */}
        <div className="relative max-w-4xl mx-auto">
          {/* Glass Card */}
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[300px]">
            <Quote className="absolute top-8 left-8 text-yofs-blue-neon/10 w-24 h-24 -z-10" />

            <div className="space-y-6">
              {/* Stars & Metric */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex space-x-1">
                  {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yofs-blue-neon text-yofs-blue-neon" />
                  ))}
                </div>
                <span className="text-xs font-mono font-bold bg-yofs-blue-neon/15 text-yofs-blue-neon border border-yofs-blue-neon/20 px-2.5 py-1 rounded">
                  {reviews[activeIndex].metric}
                </span>
              </div>

              {/* Quote text */}
              <p className="text-lg sm:text-xl text-gray-200 font-light leading-relaxed italic">
                "{reviews[activeIndex].quote}"
              </p>

              {/* Author Detail */}
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-bold text-white">{reviews[activeIndex].name}</h4>
                  <p className="text-xs text-gray-400 font-medium">
                    {reviews[activeIndex].role} &mdash; <span className="text-yofs-blue-neon">{reviews[activeIndex].company}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Slider dots */}
            <div className="flex justify-center space-x-2 mt-8">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === i ? 'bg-yofs-blue-neon w-6' : 'bg-gray-700 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Left/Right Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute top-1/2 -left-4 sm:-left-12 -translate-y-1/2 w-10 h-10 rounded-full glass-panel border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-yofs-blue-neon transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute top-1/2 -right-4 sm:-right-12 -translate-y-1/2 w-10 h-10 rounded-full glass-panel border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-yofs-blue-neon transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Partners Logos & Badges Row */}
        <div className="pt-10 border-t border-white/5 space-y-10">
          {/* Logo ticker */}
          <div className="text-center space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Corporate System Integration Partners</span>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-60">
              {partners.map((partner, i) => (
                <span 
                  key={i} 
                  className="text-sm font-display font-bold text-gray-400 hover:text-white transition-colors duration-300 tracking-wider"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-slate-900/30 border border-white/5 rounded-2xl p-4 flex items-center space-x-3.5">
              <ShieldCheck size={32} className="text-yofs-blue-neon shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">ISO 27001 Shield</h4>
                <p className="text-[10px] text-gray-400">Certified secure datacenter environments.</p>
              </div>
            </div>

            <div className="bg-slate-900/30 border border-white/5 rounded-2xl p-4 flex items-center space-x-3.5">
              <Trophy size={32} className="text-yofs-blue-neon shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Telecom Innovation Award</h4>
                <p className="text-[10px] text-gray-400">Leading provider of SD-WAN services.</p>
              </div>
            </div>

            <div className="bg-slate-900/30 border border-white/5 rounded-2xl p-4 flex items-center space-x-3.5">
              <Award size={32} className="text-yofs-blue-neon shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">SOC 2 Type II Compliant</h4>
                <p className="text-[10px] text-gray-400">Rigorous system and data security control audits.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
