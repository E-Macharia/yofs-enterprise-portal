import React, { useState } from 'react';
import { Network, Cloud, Cpu, ShieldCheck, ExternalLink, X } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = ['All', 'Networking', 'Cloud', 'AI & Data', 'Security'];

  const projects = [
    {
      title: 'Fiber Optic Campus Connectivity',
      category: 'Networking',
      icon: Network,
      client: 'Metro University Hub',
      stat: '10 Gbps Backhaul',
      description: 'Design and deployment of single-mode fiber optic cabling linking 42 campus facilities. Features high-density splicing, multi-ring redundant routing, and core Cisco switches installation.',
      result: 'Latencies reduced by 72%. Campus network capacity scaled to accommodate 35,000 active wireless connections with zero downtime.',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'FinTech Multi-Cloud Migration',
      category: 'Cloud',
      icon: Cloud,
      client: 'Apex Financial Services',
      stat: '100% Core Migration',
      description: 'Seamless migration of legacy database and trading servers to a redundant AWS/Azure hybrid cloud cluster. Utilized containerized Docker deployments and Kubernetes auto-scaling groups.',
      result: 'Yearly server upkeep overhead reduced by 40% while maintaining strict PCI-DSS and SOC 2 security compliance frameworks.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Enterprise AI Predictive Analytics',
      category: 'AI & Data',
      icon: Cpu,
      client: 'Omni Retail Corporation',
      stat: '94% Forecast Accuracy',
      description: 'Development of custom PyTorch prediction algorithms running on cloud datasets to forecast inventory requirements. Linked to a real-time React dashboard with streaming WebSockets.',
      result: 'Inventory waste decreased by 18% in the first quarter of deployment, optimizing stock replenishment schedules across 120 retail outlets.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'SD-WAN WAN Network Overhaul',
      category: 'Networking',
      icon: Network,
      client: 'Logix Global Shipping',
      stat: '54 Branch Offices Unified',
      description: 'Standardization of branch office network nodes using SD-WAN technology over secure IPSec tunnels. Implemented redundant LTE and broadband failover connections.',
      result: 'Branch connectivity failures dropped to absolute zero. Network administrators can now manage configurations across all sites through a single panel.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Autonomous Gidi Support Agent',
      category: 'AI & Data',
      icon: Cpu,
      client: 'YOFS Cloud Services',
      stat: '85% Autom. Support Tickets',
      description: 'Implementation of the Gidi customer assistant utilizing LangChain and custom vector databases. Allows text, file processing, and simulated voice support routing.',
      result: 'Support response delays dropped from hours to seconds. Customer satisfaction surveys showed a 35% improvement in support quality scores.',
      image: 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Zero-Trust Cybersecurity Audit',
      category: 'Security',
      icon: ShieldCheck,
      client: 'Nations Health Group',
      stat: 'HIPAA Shield Verified',
      description: 'Comprehensive network security assessment including penetration testing, code architecture review, and zero-trust routing deployment.',
      result: 'Identified and patched 14 critical access vulnerabilities. Implemented role-based network isolation to protect patient healthcare files.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-gray-900/20 border-y border-white/5 relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-yofs-blue/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-yofs-blue/10 border border-yofs-blue-neon/20">
            <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon"></span>
            <span className="text-[10px] font-bold tracking-widest text-yofs-blue-neon uppercase">Deployment Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Proven Track Records
          </h2>
          <p className="text-gray-400 font-light text-sm sm:text-base">
            Take a look at how we deploy high-speed fiber lines, cloud computing frameworks, automated AI dashboards, and robust cybersecurity shields for leading global brands.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center space-x-2 mb-12 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                filter === cat 
                  ? 'bg-yofs-blue text-white shadow-md shadow-yofs-blue/20' 
                  : 'bg-slate-900/80 text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => {
            const IconComp = project.icon;
            return (
              <div 
                key={i} 
                onClick={() => setActiveProject(project)}
                className="glass-panel rounded-2xl overflow-hidden glass-card-hover group cursor-pointer flex flex-col justify-between"
              >
                {/* Image & Icon Overlay */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Category icon */}
                  <div className="absolute top-4 left-4 z-20 w-8 h-8 rounded-lg bg-yofs-blue-deep/80 backdrop-blur border border-white/10 flex items-center justify-center text-yofs-blue-neon">
                    <IconComp size={16} />
                  </div>
                  
                  {/* Metric Stat Overlay */}
                  <span className="absolute bottom-4 right-4 z-20 text-[10px] font-mono font-bold bg-yofs-blue/80 text-white px-2 py-0.5 rounded backdrop-blur">
                    {project.stat}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider text-yofs-blue-neon font-bold">
                      {project.client}
                    </span>
                    <h3 className="text-base font-bold text-white group-hover:text-yofs-blue-neon transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 font-light text-xs line-clamp-3 mt-1 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center text-xs font-semibold text-yofs-blue-neon group-hover:text-white transition-colors pt-4 border-t border-white/5 space-x-1.5 mt-auto">
                    <span>Inspect Case Study</span>
                    <ExternalLink size={12} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-xl rounded-3xl p-6 relative overflow-hidden animate-scale-up border border-yofs-blue-neon/30">
            {/* Modal Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-yofs-blue/20 rounded-full blur-3xl pointer-events-none"></div>

            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="space-y-5">
              <div className="flex items-center space-x-3 pb-3 border-b border-white/5">
                <div className="w-12 h-12 rounded-xl bg-yofs-blue/10 border border-yofs-blue-neon/20 flex items-center justify-center text-yofs-blue-neon">
                  {React.createElement(activeProject.icon, { size: 24 })}
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-yofs-blue-neon bg-yofs-blue/10 px-2 py-0.5 rounded">
                    Case Study: {activeProject.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">{activeProject.title}</h3>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/60 p-3.5 rounded-xl border border-white/5">
                  <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Enterprise Client</span>
                  <p className="text-xs font-semibold text-white mt-0.5">{activeProject.client}</p>
                </div>
                <div className="bg-slate-900/60 p-3.5 rounded-xl border border-white/5">
                  <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Key Metric</span>
                  <p className="text-xs font-semibold text-yofs-blue-neon mt-0.5">{activeProject.stat}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs uppercase font-bold tracking-widest text-white">Project Scope</h4>
                <p className="text-gray-300 font-light text-xs leading-relaxed">
                  {activeProject.description}
                </p>
              </div>

              <div className="bg-yofs-blue/10 border border-yofs-blue-neon/20 p-4 rounded-xl space-y-1">
                <h4 className="text-xs uppercase font-bold tracking-widest text-yofs-blue-neon">Deliverable Result</h4>
                <p className="text-white text-xs font-light leading-relaxed">
                  {activeProject.result}
                </p>
              </div>

              <button
                onClick={() => setActiveProject(null)}
                className="w-full py-3 bg-yofs-blue hover:bg-yofs-blue-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
