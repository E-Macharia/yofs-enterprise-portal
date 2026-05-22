import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, ShieldAlert } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'IT Consultancy',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          clientName: formData.name,
          clientEmail: formData.email,
          serviceType: formData.subject,
          bookingDate: new Date().toISOString().split('T')[0],
          bookingTime: '09:00 AM',
          notes: `Phone: ${formData.phone}. Message: ${formData.message}`
        })
      });

      if (!response.ok) {
        throw new Error('Server connection error. Please try again.');
      }

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'IT Consultancy',
        message: ''
      });
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const contactDetails = [
    {
      title: 'Global Inquiries',
      value: 'solutions@yofs.com',
      icon: Mail,
      href: 'mailto:solutions@yofs.com'
    },
    {
      title: 'Support Desk',
      value: 'support@yofs.com',
      icon: Mail,
      href: 'mailto:support@yofs.com'
    },
    {
      title: 'Direct Tele-line',
      value: '+254 (0) 790 000 000',
      icon: Phone,
      href: 'tel:+254790000000'
    },
    {
      title: 'Headquarters',
      value: 'YOFS Tower, 8th Floor, Corporate Gateway, Nairobi',
      icon: MapPin,
      href: 'https://maps.google.com'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gray-900/40 border-t border-white/5 relative">
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-yofs-blue/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-yofs-blue/10 border border-yofs-blue-neon/20">
            <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon"></span>
            <span className="text-[10px] font-bold tracking-widest text-yofs-blue-neon uppercase">Communications Hub</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Connect With Our Engineers
          </h2>
          <p className="text-gray-400 font-light text-sm sm:text-base">
            Ready to deploy fiber infrastructure, migrate storage databases, or build enterprise AI pipelines? Reach out to our solutions department today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: Cards & Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactDetails.map((detail, i) => {
                const IconComp = detail.icon;
                return (
                  <a 
                    href={detail.href} 
                    key={i}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-yofs-blue-neon/20 hover:bg-slate-900/40 transition-all duration-300 flex flex-col justify-between space-y-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-yofs-blue/15 flex items-center justify-center text-yofs-blue-neon">
                      <IconComp size={16} />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">{detail.title}</h4>
                      <p className="text-xs text-white font-medium break-words mt-0.5">{detail.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Custom Interactive Map Representation */}
            <div className="glass-panel rounded-2xl p-4 overflow-hidden relative border border-white/5 bg-slate-950/80 min-h-[220px] flex flex-col justify-between">
              <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold mb-2">Office Vector Mapping</span>
              
              {/* Graphic Vector Representation of Map */}
              <div className="relative w-full h-36 bg-slate-900/60 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center">
                {/* Visual grid lines */}
                <div className="absolute inset-0 digital-grid opacity-20"></div>
                {/* Node coordinates */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="relative flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yofs-blue-neon opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-yofs-blue/80 border border-yofs-blue-neon flex items-center justify-center">
                      <MapPin size={10} className="text-white" />
                    </span>
                  </span>
                  <span className="text-[8px] font-bold text-white uppercase tracking-widest bg-yofs-blue-deep px-1.5 py-0.5 rounded border border-white/10 mt-1">
                    YOFS TOWER
                  </span>
                </div>
              </div>

              {/* Quick WhatsApp Support trigger */}
              <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/5">
                <span className="text-[10px] text-gray-400">Response Delay: &lt; 5 Minutes</span>
                <a 
                  href="https://wa.me/254790000000"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 text-[10px] font-bold tracking-wider uppercase transition-colors"
                >
                  <MessageSquare size={12} />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
              <h3 className="text-lg font-bold text-white mb-6">Submit a Proposal Request</h3>

              {submitted ? (
                <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-6 text-center space-y-3">
                  <span className="text-3xl">🎉</span>
                  <h4 className="text-base font-bold text-white">Proposal Successfully Dispatched</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                    Thank you for contacting YOFS. Our enterprise engineering team will analyze your requirements and get in touch with you at the email address provided within 2 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Full Name</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Corporate Email</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john.doe@company.com"
                        className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Contact Phone</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 700 000 000"
                        className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Target Solutions Area</label>
                      <select 
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-yofs-blue-neon transition-colors"
                      >
                        <option value="Fiber Optic Cabling">Fiber Optic Cabling</option>
                        <option value="Telecommunications Solutions">Telecommunications Solutions</option>
                        <option value="Network Infrastructure">Network Infrastructure</option>
                        <option value="Cloud Hosting">Cloud Hosting</option>
                        <option value="AI Automation">AI Automation & ML</option>
                        <option value="Cybersecurity Solutions">Cybersecurity Solutions</option>
                        <option value="IT Consultancy">IT Consultancy</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Project Scope Brief</label>
                    <textarea 
                      required
                      rows="4"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Outline your connectivity or software deployment objectives here..."
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon transition-colors resize-none"
                    ></textarea>
                  </div>

                  {error && (
                    <div className="flex items-center space-x-2 text-xs text-red-400 bg-red-500/10 p-3 rounded-xl border border-red-500/20">
                      <ShieldAlert size={14} />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full py-3.5 bg-yofs-blue hover:bg-yofs-blue-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-[0_4px_15px_rgba(0,102,179,0.2)] disabled:opacity-50"
                  >
                    <span>{loading ? 'Transmitting...' : 'Transmit Proposal Request'}</span>
                    {!loading && <Send size={12} />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
