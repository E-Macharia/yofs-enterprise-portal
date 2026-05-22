import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, ChevronRight, CheckCircle2, ShieldCheck, Cpu, Database, Cable, Sparkles, Send } from 'lucide-react';

export default function BookingPortal({ initialService }) {
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    serviceType: initialService || 'IT Consultancy',
    bookingDate: '',
    bookingTime: '',
    notes: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  // Auto-fill initial service if set
  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, serviceType: initialService }));
    }
  }, [initialService]);

  // AI-assisted booking recommendation generator
  useEffect(() => {
    const service = formData.serviceType;
    if (service.includes('Fiber') || service.includes('Telecom') || service.includes('Network')) {
      setRecommendation({
        title: 'Recommended Package: Gigabit Fiber Core Enterprise',
        desc: 'Includes symmetric dedicated fiber optic line, redundant LTE microwave failover switch, and full SNMP network management integrations.',
        badge: 'Fiber Optimize',
        icon: Cable
      });
    } else if (service.includes('Cloud') || service.includes('Hosting') || service.includes('Server') || service.includes('Backup')) {
      setRecommendation({
        title: 'Recommended Package: Multi-Cloud High Uptime Cluster',
        desc: 'Includes high-availability VPS hosts, custom Docker orchestration settings, and continuous backup geographical replication.',
        badge: 'Redundant Stack',
        icon: Database
      });
    } else if (service.includes('AI') || service.includes('Machine') || service.includes('Data') || service.includes('Analysis')) {
      setRecommendation({
        title: 'Recommended Package: Cognitive Enterprise Intelligence Suite',
        desc: 'Includes bespoke LLM orchestration chains (Gidi Agent cores), custom trained regression algorithms, and WebGL charts dashboard panel builds.',
        badge: 'Cognitive Boost',
        icon: Cpu
      });
    } else {
      setRecommendation({
        title: 'Recommended Package: Technology Infrastructure Audit',
        desc: 'Includes a complete on-site penetration scan, legacy system performance check, and security SLA design consultancy.',
        badge: 'Consultancy Prep',
        icon: Sparkles
      });
    }
  }, [formData.serviceType]);

  const timeSlots = [
    '09:00 AM', '10:30 AM', '11:00 AM', '01:30 PM', '03:00 PM', '04:30 PM'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectTime = (slot) => {
    setFormData(prev => ({ ...prev, bookingTime: slot }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.bookingDate || !formData.bookingTime) {
      alert('Please select both a date and an available time slot.');
      return;
    }
    setLoading(true);

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Booking dispatch failed. Please try again.');
      }

      setSubmitted(true);
    } catch (err) {
      alert(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-gray-950 relative min-h-screen pt-32">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-1/10 w-96 h-96 bg-yofs-blue/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-yofs-blue/10 border border-yofs-blue-neon/20">
            <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon"></span>
            <span className="text-[10px] font-bold tracking-widest text-yofs-blue-neon uppercase">Consultation Scheduler</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Schedule an Engineering Session
          </h2>
          <p className="text-gray-400 font-light text-sm">
            Select a solution area, pick a suitable time slot on our calendar, and our C-level systems architects will map out your roadmap.
          </p>
        </div>

        {submitted ? (
          <div className="max-w-2xl mx-auto glass-panel border border-green-500/20 rounded-3xl p-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 mx-auto">
              <CheckCircle2 size={32} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Session Confirmed</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
                Your consultation has been booked successfully for <strong className="text-white">{formData.bookingDate}</strong> at <strong className="text-white">{formData.bookingTime}</strong>. 
                A calendar invitation with a secure virtual meeting link has been dispatched to <strong className="text-white">{formData.clientEmail}</strong>.
              </p>
            </div>
            <div className="pt-6 border-t border-white/5 flex items-center justify-center space-x-2 text-[10px] text-gray-500 font-mono">
              <ShieldCheck size={14} className="text-yofs-blue-neon" />
              <span>Reference Key: BKG-{Math.floor(Math.random() * 90000 + 10000)}</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form & Calendar: Left Grid (8 cols) */}
            <div className="lg:col-span-8">
              <form onSubmit={handleSubmit} className="glass-panel border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
                
                {/* Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Your Name</label>
                    <input
                      required
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Enterprise Email</label>
                    <input
                      required
                      type="email"
                      name="clientEmail"
                      value={formData.clientEmail}
                      onChange={handleChange}
                      placeholder="jane.doe@company.com"
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Solution Category</label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-yofs-blue-neon transition-colors"
                    >
                      <option value="Fiber Optic Cabling">Fiber Optic Cabling</option>
                      <option value="Telecommunications Solutions">Telecommunications Solutions</option>
                      <option value="Network Infrastructure">Network Infrastructure</option>
                      <option value="Cloud Hosting">Cloud Hosting</option>
                      <option value="AI Automation">AI Automation & ML</option>
                      <option value="Cybersecurity Solutions">Cybersecurity Solutions</option>
                      <option value="IT Consultancy">IT Consultancy & R&D</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Session Date</label>
                    <div className="relative">
                      <input
                        required
                        type="date"
                        name="bookingDate"
                        value={formData.bookingDate}
                        onChange={handleChange}
                        className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-yofs-blue-neon transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Time Slots Selector */}
                <div className="space-y-2.5">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider flex items-center space-x-1.5">
                    <Clock size={12} className="text-yofs-blue-neon" />
                    <span>Available Time Slots</span>
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {timeSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleSelectTime(slot)}
                        className={`py-2 rounded-xl text-center text-xs font-semibold font-mono transition-all duration-300 ${
                          formData.bookingTime === slot 
                            ? 'bg-yofs-blue text-white shadow-md border-yofs-blue-neon' 
                            : 'bg-slate-950/60 text-gray-400 border border-white/10 hover:border-white/20'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Integration Notes (Optional)</label>
                  <textarea
                    rows="3"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Provide details about your project timelines, hosting constraints, or network sizing needs..."
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  disabled={loading}
                  type="submit"
                  className="w-full py-3.5 bg-yofs-blue hover:bg-yofs-blue-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-[0_4px_15px_rgba(0,102,179,0.2)] disabled:opacity-50"
                >
                  <span>{loading ? 'Processing Schedule...' : 'Lock In Consultation'}</span>
                  {!loading && <ChevronRight size={14} />}
                </button>
              </form>
            </div>

            {/* AI Recommendation Sidebar: Right Grid (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              {recommendation && (
                <div className="glass-panel border border-yofs-blue-neon/20 rounded-3xl p-6 relative overflow-hidden bg-gradient-to-br from-slate-900/60 to-yofs-blue-deep">
                  {/* Subtle Sparkle background */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-yofs-blue-neon/10 rounded-full blur-2xl pointer-events-none"></div>

                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-yofs-blue/20 flex items-center justify-center text-yofs-blue-neon">
                        {React.createElement(recommendation.icon, { size: 18 })}
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold text-yofs-blue-neon tracking-widest block">AI Recommendation</span>
                        <span className="text-[10px] font-bold text-white uppercase tracking-wider bg-yofs-blue/25 px-2 py-0.5 rounded border border-yofs-blue-neon/20 mt-0.5 inline-block">
                          {recommendation.badge}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <h4 className="text-xs font-bold text-white leading-relaxed">
                        {recommendation.title}
                      </h4>
                      <p className="text-gray-400 font-light text-[11px] leading-relaxed">
                        {recommendation.desc}
                      </p>
                    </div>

                    <div className="flex items-center space-x-1 text-[10px] text-yofs-blue-neon font-medium pt-2">
                      <CheckCircle2 size={12} />
                      <span>Complimentary SLA blueprint included</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Secure Booking Checklist */}
              <div className="glass-panel border border-white/10 rounded-3xl p-6 space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-widest text-white">SLA Consult Framework</h4>
                <ul className="space-y-3 text-[11px] text-gray-400 font-light">
                  <li className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon mt-1 shrink-0"></span>
                    <span>Direct coordination with Senior Solution Engineers.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon mt-1 shrink-0"></span>
                    <span>Custom network or database topology maps drafted post-call.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon mt-1 shrink-0"></span>
                    <span>Pricing and deployment timeline estimates provided in under 24 hours.</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}
