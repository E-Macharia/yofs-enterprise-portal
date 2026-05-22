import React, { useState, useEffect } from 'react';
import { 
  Lock, Mail, User, ShieldCheck, Plus, ArrowDownToLine, 
  HelpCircle, Server, Activity, CreditCard, ChevronRight, AlertTriangle 
} from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import Logo from './Logo';

// Register ChartJS modules
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function ClientDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  
  // Auth Form State
  const [authData, setAuthData] = useState({ name: '', email: '', password: '' });
  const [authLoading, setAuthLoading] = useState(false);
  const [clientProfile, setClientProfile] = useState(null);

  // Tickets & Billing States
  const [tickets, setTickets] = useState([]);
  const [newTicket, setNewTicket] = useState({ title: '', category: 'Technical Support', priority: 'Medium', message: '' });
  const [ticketModal, setTicketModal] = useState(false);
  const [ticketLoading, setTicketLoading] = useState(false);

  // Simulated Telemetry Chart Data
  const chartData = {
    labels: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'],
    datasets: [
      {
        fill: true,
        label: 'Fiber Core Bandwidth Flow (Gbps)',
        data: [4.2, 5.8, 8.4, 7.9, 6.1, 9.2, 8.8],
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.1)',
        tension: 0.4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748b', font: { size: 9 } } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748b', font: { size: 9 } } }
    }
  };

  const subscriptions = [
    { name: 'Symmetric Fiber Core (Enterprise)', speed: '1 Gbps Dedicated', cost: '$450/mo', status: 'Active', icon: Activity },
    { name: 'Redundant Cloud VPS Cluster', speed: '32 Core / 128GB RAM', cost: '$380/mo', status: 'Active', icon: Server },
    { name: 'Zero-Trust Cybersecurity Shield', speed: '24/7 SIEM Auditing', cost: '$250/mo', status: 'Active', icon: ShieldCheck }
  ];

  const invoices = [
    { id: 'INV-5041', date: 'May 15, 2026', amount: '$1,080.00', status: 'Paid' },
    { id: 'INV-4923', date: 'Apr 15, 2026', amount: '$1,080.00', status: 'Paid' },
    { id: 'INV-4810', date: 'Mar 15, 2026', amount: '$1,080.00', status: 'Paid' }
  ];

  // Fetch Tickets from Backend Express server
  const fetchTickets = async (email) => {
    try {
      const response = await fetch(`/api/tickets?email=${encodeURIComponent(email)}`);
      if (response.ok) {
        const data = await response.json();
        setTickets(data);
      }
    } catch (err) {
      console.error('Error fetching tickets:', err);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);

    try {
      const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authData)
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Authentication failed.');
      }

      const profile = await response.json();
      setClientProfile(profile);
      setAuthData({ name: '', email: '', password: '' });
      setIsLoggedIn(true);
      fetchTickets(profile.email);
    } catch (err) {
      alert(err.message || 'Something went wrong.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!newTicket.title || !newTicket.message) return;
    setTicketLoading(true);

    try {
      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientEmail: clientProfile.email,
          title: newTicket.title,
          category: newTicket.category,
          priority: newTicket.priority,
          description: newTicket.message
        })
      });

      if (response.ok) {
        setNewTicket({ title: '', category: 'Technical Support', priority: 'Medium', message: '' });
        setTicketModal(false);
        fetchTickets(clientProfile.email);
      } else {
        throw new Error('Ticket submission failed.');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setTicketLoading(false);
    }
  };

  return (
    <section id="portal" className="py-24 bg-gray-950 relative min-h-screen pt-32 flex items-center justify-center">
      {/* Decorative radial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yofs-blue/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        {!isLoggedIn ? (
          
          /* LOGIN / REGISTER UI SCREEN */
          <div className="max-w-md mx-auto glass-panel border border-white/10 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
            {/* Top Logo branding */}
            <div className="flex flex-col items-center pb-6 mb-6 border-b border-white/5">
              <Logo size="lg" variant="vertical" />
              <h3 className="text-lg font-bold text-white mt-4">Secure Client Portal</h3>
              <p className="text-[11px] text-gray-500 font-light mt-0.5 uppercase tracking-widest">Authorized Access Gateways</p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Company Name</label>
                  <div className="relative">
                    <input
                      required
                      type="text"
                      placeholder="Acme Corp"
                      value={authData.name}
                      onChange={(e) => setAuthData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon"
                    />
                    <User className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Corporate Email</label>
                <div className="relative">
                  <input
                    required
                    type="email"
                    placeholder="name@company.com"
                    value={authData.email}
                    onChange={(e) => setAuthData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon"
                  />
                  <Mail className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Gateway Password</label>
                <div className="relative">
                  <input
                    required
                    type="password"
                    placeholder="••••••••"
                    value={authData.password}
                    onChange={(e) => setAuthData(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon"
                  />
                  <Lock className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
                </div>
              </div>

              <button
                disabled={authLoading}
                type="submit"
                className="w-full py-3 bg-yofs-blue hover:bg-yofs-blue-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-[0_4px_15px_rgba(0,102,179,0.2)] disabled:opacity-50 mt-2"
              >
                <span>{authLoading ? 'Verifying Gateway...' : authMode === 'login' ? 'Establish Link' : 'Register Corporate Access'}</span>
              </button>
            </form>

            {/* Toggle login modes */}
            <div className="pt-6 mt-6 border-t border-white/5 text-center text-xs text-gray-500 font-light">
              {authMode === 'login' ? (
                <span>
                  New enterprise partner?{' '}
                  <button 
                    onClick={() => setAuthMode('register')} 
                    className="text-yofs-blue-neon hover:text-white font-medium transition-colors"
                  >
                    Request Credentials
                  </button>
                </span>
              ) : (
                <span>
                  Already verified?{' '}
                  <button 
                    onClick={() => setAuthMode('login')} 
                    className="text-yofs-blue-neon hover:text-white font-medium transition-colors"
                  >
                    Enter Gateway Link
                  </button>
                </span>
              )}
            </div>
          </div>
        ) : (
          
          /* ENTERPRISE DASHBOARD UI SECTION */
          <div className="space-y-6">
            
            {/* Dashboard Header Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 glass-panel border border-white/10 rounded-2xl gap-4">
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-yofs-blue-neon">Enterprise Dashboard</span>
                <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                  <span>Welcome back, {clientProfile.name || 'Enterprise Client'}</span>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                </h3>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className="text-[10px] font-mono bg-slate-900 border border-white/10 text-gray-400 px-3 py-1 rounded">
                  System Client: {clientProfile.email}
                </span>
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setClientProfile(null);
                    setTickets([]);
                  }}
                  className="px-3 py-1 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 rounded text-xs font-semibold transition-colors"
                >
                  Log Out
                </button>
              </div>
            </div>

            {/* Dashboard Grid Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Subscriptions & Billing (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Active Subscriptions */}
                <div className="glass-panel border border-white/10 rounded-2xl p-5 space-y-4">
                  <h4 className="text-xs uppercase font-bold text-white tracking-widest">Active Solutions Subscriptions</h4>
                  <div className="space-y-3">
                    {subscriptions.map((sub, i) => {
                      const SubIcon = sub.icon;
                      return (
                        <div key={i} className="bg-slate-900/60 border border-white/5 p-4 rounded-xl flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-9 h-9 rounded-lg bg-yofs-blue/15 flex items-center justify-center text-yofs-blue-neon">
                              <SubIcon size={16} />
                            </div>
                            <div>
                              <h5 className="text-xs font-bold text-white">{sub.name}</h5>
                              <p className="text-[10px] text-gray-400 mt-0.5">{sub.speed}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-mono font-bold text-white block">{sub.cost}</span>
                            <span className="text-[8px] bg-green-500/15 border border-green-500/20 text-green-400 px-2 py-0.5 rounded uppercase font-bold mt-1 inline-block">
                              {sub.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Simulated Telemetry Charts */}
                <div className="glass-panel border border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs uppercase font-bold text-white tracking-widest">Real-time Infrastructure Telemetry</h4>
                    <span className="text-[9px] font-mono text-green-400 flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></span>
                      <span>ACTIVE TELEMETRY STREAM</span>
                    </span>
                  </div>
                  
                  {/* React Line Chart */}
                  <div className="h-44 w-full relative">
                    <Line data={chartData} options={chartOptions} />
                  </div>
                </div>

              </div>

              {/* Right Column: Support Tickets & Invoices (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Support Tickets Section */}
                <div className="glass-panel border border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs uppercase font-bold text-white tracking-widest">Open Support Tickets</h4>
                    <button
                      onClick={() => setTicketModal(true)}
                      className="flex items-center space-x-1 px-2.5 py-1 bg-yofs-blue/25 border border-yofs-blue-neon/20 hover:bg-yofs-blue/40 text-yofs-blue-neon rounded text-[10px] font-bold uppercase transition-colors"
                    >
                      <Plus size={12} />
                      <span>New Ticket</span>
                    </button>
                  </div>

                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {tickets.length > 0 ? (
                      tickets.map(ticket => (
                        <div key={ticket.id} className="bg-slate-900/60 border border-white/5 p-3 rounded-xl flex justify-between items-start">
                          <div>
                            <h5 className="text-xs font-bold text-white">{ticket.title}</h5>
                            <div className="flex items-center space-x-2 text-[9px] text-gray-500 mt-1">
                              <span>#{ticket.id}</span>
                              <span>&bull;</span>
                              <span>{ticket.category}</span>
                            </div>
                          </div>
                          <span className={`text-[8px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                            ticket.priority === 'High' 
                              ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                              : 'bg-yofs-blue-neon/10 text-yofs-blue-neon border border-yofs-blue-neon/20'
                          }`}>
                            {ticket.priority}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500 text-xs">
                        No support tickets currently open.
                      </div>
                    )}
                  </div>
                </div>

                {/* Billing & Invoices */}
                <div className="glass-panel border border-white/10 rounded-2xl p-5 space-y-4">
                  <h4 className="text-xs uppercase font-bold text-white tracking-widest">Invoices & Billing Hist.</h4>
                  <div className="space-y-2">
                    {invoices.map((inv, i) => (
                      <div key={i} className="bg-slate-900/60 border border-white/5 p-3 rounded-xl flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-3">
                          <CreditCard size={14} className="text-yofs-blue-neon" />
                          <div>
                            <span className="font-bold text-white">{inv.id}</span>
                            <span className="text-[10px] text-gray-500 block">{inv.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-gray-300">{inv.amount}</span>
                          <button className="text-gray-400 hover:text-white transition-colors">
                            <ArrowDownToLine size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}
      </div>

      {/* Create Support Ticket Modal overlay */}
      {ticketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-3xl p-6 relative overflow-hidden border border-yofs-blue-neon/30">
            <h3 className="text-lg font-bold text-white mb-4">Create Enterprise Support Ticket</h3>
            <form onSubmit={handleCreateTicket} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Ticket Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Server Latency Issue on VPS Cluster"
                  value={newTicket.title}
                  onChange={(e) => setNewTicket(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Category</label>
                  <select
                    value={newTicket.category}
                    onChange={(e) => setNewTicket(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-yofs-blue-neon"
                  >
                    <option value="Technical Support">Technical Support</option>
                    <option value="Fiber Infrastructure">Fiber Infrastructure</option>
                    <option value="Billing & Finance">Billing & Finance</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Priority</label>
                  <select
                    value={newTicket.priority}
                    onChange={(e) => setNewTicket(prev => ({ ...prev, priority: e.target.value }))}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-yofs-blue-neon"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Description of Issue</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Outline the incident details, specific node impact, and logs if available..."
                  value={newTicket.message}
                  onChange={(e) => setNewTicket(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon resize-none"
                ></textarea>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  disabled={ticketLoading}
                  type="submit"
                  className="flex-1 py-3 bg-yofs-blue hover:bg-yofs-blue-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50"
                >
                  {ticketLoading ? 'Generating Ticket...' : 'Dispatch Ticket'}
                </button>
                <button
                  type="button"
                  onClick={() => setTicketModal(false)}
                  className="flex-1 py-3 glass-panel hover:bg-white/5 text-gray-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors border border-white/10"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
