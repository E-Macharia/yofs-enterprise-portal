import React, { useState } from 'react';
import { 
  Cable, PhoneCall, Network, ShieldCheck, Wifi, Globe, 
  Cloud, HardDrive, Cpu, Database, PieChart, Play, 
  Cpu as AiIcon, ShieldAlert, Fingerprint, Eye, RefreshCw, 
  BarChart3, Users, Briefcase, FileCode, Landmark, Search, 
  ChevronRight, Calendar, ArrowRight, X
} from 'lucide-react';

export default function Services({ setActiveView, setBookingService }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalService, setModalService] = useState(null);

  const categories = [
    'All',
    'Telecom & Networks',
    'Cloud & Infrastructure',
    'AI & Data Analytics',
    'Cybersecurity',
    'Consulting & Strategy',
    'R&D & Engineering'
  ];

  const servicesData = [
    // Telecom & Networks
    {
      name: 'Fiber Optic Cabling',
      category: 'Telecom & Networks',
      icon: Cable,
      description: 'Ultra-high-speed structured cabling solutions for modern enterprises, supporting multi-gigabit routing and minimal packet latency.',
      highlights: ['Single-mode & multi-mode fiber', 'High-density splicing', 'OTDR link testing', 'Structured cable routing']
    },
    {
      name: 'Telecommunications Solutions',
      category: 'Telecom & Networks',
      icon: PhoneCall,
      description: 'Integrated corporate communication tools including VoIP gateways, session border controllers, and global unified messaging.',
      highlights: ['VoIP trunking', 'SIP gateways', 'Virtual PBX networks', 'Unified communications']
    },
    {
      name: 'Network Infrastructure',
      category: 'Telecom & Networks',
      icon: Network,
      description: 'Physical and logical architecture design for corporate offices, distribution yards, and remote datacenters.',
      highlights: ['Rack integration', 'Layer 2/3 core switching', 'Structured grounding', 'UPS power failover']
    },
    {
      name: 'Network Management Services',
      category: 'Telecom & Networks',
      icon: ShieldCheck,
      description: '24/7 proactive network monitoring, remote device configuration updates, and bandwidth optimization.',
      highlights: ['SNMP monitoring', 'Automatic load balancing', 'SLA compliance checks', 'Config backup systems']
    },
    {
      name: 'LAN/WAN Solutions',
      category: 'Telecom & Networks',
      icon: Network,
      description: 'Local and wide area networking design using SD-WAN technology to optimize bandwidth routing across multi-branch hubs.',
      highlights: ['SD-WAN deployment', 'VPN mesh tunnels', 'Dynamic routing (OSPF, BGP)', 'VLAN isolation']
    },
    {
      name: 'Wireless Networking',
      category: 'Telecom & Networks',
      icon: Wifi,
      description: 'High-density Enterprise Wi-Fi and private LTE networks for office spaces, warehouses, and open campuses.',
      highlights: ['Wi-Fi 6E & 7 standards', 'Heatmap RF planning', 'Captive portal auth', 'Rogue AP detection']
    },
    {
      name: 'Internet Solutions',
      category: 'Telecom & Networks',
      icon: Globe,
      description: 'Symmetric high-speed fiber internet and redundant microwave links for mission-critical corporate operations.',
      highlights: ['Symmetric gigabit bandwidth', 'Multi-homed IP transits', 'Failsafe LTE backups', 'Dedicated IP pools']
    },
    // Cloud & Server Infrastructure
    {
      name: 'Cloud Hosting',
      category: 'Cloud & Infrastructure',
      icon: Cloud,
      description: 'Scalable multi-cloud deployments (AWS, Azure, and private server clusters) with dynamic load scaling.',
      highlights: ['Serverless execution', 'Kubernetes clusters', 'CDN caching integrations', 'Auto-scaling nodes']
    },
    {
      name: 'VPS Hosting',
      category: 'Cloud & Infrastructure',
      icon: HardDrive,
      description: 'High-performance Virtual Private Servers with dedicated NVMe storage, root access, and customizable virtualization layouts.',
      highlights: ['Dedicated NVMe storage', 'Root shell access', 'KVM virtualization', 'Instant OS rebuilds']
    },
    {
      name: 'Server Management',
      category: 'Cloud & Infrastructure',
      icon: Cpu,
      description: 'Complete operating system patching, resource telemetry, log scanning, and optimization for Linux and Windows platforms.',
      highlights: ['Kernel tuning & updates', 'Docker container hosts', 'RAM & CPU telemetry', 'Daemon optimization']
    },
    {
      name: 'Backup & Disaster Recovery',
      category: 'Cloud & Infrastructure',
      icon: Database,
      description: 'Continuous block-level data backups with instant cloud failover capability to prevent data loss during hardware failures.',
      highlights: ['Real-time snapshots', 'AES-256 cloud encryption', 'RTO under 15 minutes', 'Geographic replication']
    },
    // AI, ML & Data Analytics
    {
      name: 'Data Analysis',
      category: 'AI & Data Analytics',
      icon: PieChart,
      description: 'Processing big data sets to discover actionable patterns, using Spark clusters and advanced Python pipelines.',
      highlights: ['ETL pipeline creation', 'Spark/Hadoop processing', 'Statistical regressions', 'Structured clean datasets']
    },
    {
      name: 'Business Intelligence',
      category: 'AI & Data Analytics',
      icon: BarChart3,
      description: 'Interactive analytics reports that aggregate metrics from ERP, CRM, and financial logs for C-suite decision makers.',
      highlights: ['Data warehouse schema', 'Key performance metrics', 'Trend forecasting engines', 'Automated reports']
    },
    {
      name: 'AI Automation',
      category: 'AI & Data Analytics',
      icon: Play,
      description: 'Optimizing high-volume corporate procedures with robotic process automation (RPA) and cognitive workflow systems.',
      highlights: ['Document data extraction', 'Auto-response dispatch', 'Legacy system scrapers', 'Error correction pipelines']
    },
    {
      name: 'Machine Learning Solutions',
      category: 'AI & Data Analytics',
      icon: AiIcon,
      description: 'Custom training of neural networks for predictive maintenance, churn reduction, and multi-stage classification.',
      highlights: ['Supervised classifiers', 'Anomaly detection models', 'Tensorflow custom runs', 'Edge device inference']
    },
    {
      name: 'AI Agents',
      category: 'AI & Data Analytics',
      icon: AiIcon,
      description: 'Autonomous AI staff designed to interact with databases, schedule operations, and handle complex customer requests.',
      highlights: ['LLM chain integration', 'Tool-calling pipelines', 'Chat memory storage', 'Action trigger frameworks']
    },
    {
      name: 'Dashboard Development',
      category: 'AI & Data Analytics',
      icon: BarChart3,
      description: 'Designing highly responsive visual portals using React, WebSockets, and real-time streaming tools.',
      highlights: ['WebSocket real-time push', 'Custom WebGL charts', 'Role-based widget access', 'Responsive canvas design']
    },
    // Cybersecurity & Forensics
    {
      name: 'Cybersecurity Solutions',
      category: 'Cybersecurity',
      icon: ShieldCheck,
      description: 'Multi-layer security architecture deployment including zero-trust networks, firewalls, and endpoint protection.',
      highlights: ['Zero-Trust gateways', 'Intrusion prevention (IPS)', 'SIEM log analytics', 'EDR device agents']
    },
    {
      name: 'Digital Forensics',
      category: 'Cybersecurity',
      icon: Fingerprint,
      description: 'Investigation of malicious server breaches, recovery of deleted audit records, and chain-of-custody reports.',
      highlights: ['Memory leak dump files', 'Disk clone analysis', 'Timeline reconstruction', 'Legal compliance logs']
    },
    {
      name: 'Security Audits',
      category: 'Cybersecurity',
      icon: Eye,
      description: 'Ethical hacking simulations, network penetration testing, and code structure security reviews.',
      highlights: ['OWASP Top 10 scanning', 'WAF testing audits', 'Phishing simulation drills', 'ISO 27001 prep']
    },
    {
      name: 'Incident Response',
      category: 'Cybersecurity',
      icon: ShieldAlert,
      description: '24/7 emergency response dispatch team to contain active ransomware, isolate breaches, and restore operations.',
      highlights: ['Containment in < 1 hour', 'Malware reverse logs', 'Incident root reviews', 'System rebuilding support']
    },
    // Consulting & Strategy
    {
      name: 'Business Analysis',
      category: 'Consulting & Strategy',
      icon: BarChart3,
      description: 'Process auditing to identify bottlenecks, reduce operational overhead, and standardize corporate documentation.',
      highlights: ['BPMN mapping flows', 'Cost benefit matrices', 'SOP creation services', 'Waste reduction metrics']
    },
    {
      name: 'Enterprise Consulting',
      category: 'Consulting & Strategy',
      icon: Briefcase,
      description: 'Strategic technology advisory for scaling enterprise infrastructures and managing legacy systems replacement.',
      highlights: ['TCO calculations', 'Vendor select support', 'Risk management reviews', 'Scale phase planning']
    },
    {
      name: 'ERP & CRM Solutions',
      category: 'Consulting & Strategy',
      icon: Landmark,
      description: 'Deployment and customization of enterprise ERP/CRM suites (SAP, Salesforce, Odoo) for unified workflow hubs.',
      highlights: ['Custom module coding', 'Central invoice tracking', 'Client life-cycle graphs', 'User role separation']
    },
    {
      name: 'Digital Transformation',
      category: 'Consulting & Strategy',
      icon: RefreshCw,
      description: 'Modernizing corporate tools by moving analog operations to cloud databases and automation systems.',
      highlights: ['Paper-to-Cloud design', 'Staff training sessions', 'Legacy database imports', 'SaaS platform sync']
    },
    {
      name: 'IT Consultancy',
      category: 'Consulting & Strategy',
      icon: Users,
      description: 'Ad-hoc advising for local IT departments on industry best practices, compliance structures, and disaster planning.',
      highlights: ['Compliance readiness', 'IT governance reviews', 'Hardware lifespan audits', 'SLA negotiation advice']
    },
    // R&D & Engineering
    {
      name: 'Technology Research',
      category: 'R&D & Engineering',
      icon: Cpu,
      description: 'Exploring emerging hardware systems (Quantum computing nodes, custom IoT chipsets) for unique use cases.',
      highlights: ['Quantum protocol reviews', 'IoT SoC prototyping', 'Patents and IP filing', 'Hardware benchmarking']
    },
    {
      name: 'AI Research',
      category: 'R&D & Engineering',
      icon: AiIcon,
      description: 'Developing proprietary machine learning models, custom transformer weights, and specialized neural pathways.',
      highlights: ['Pretraining custom LLMs', 'Weights optimization', 'Reinforcement feedback', 'Academic research logs']
    },
    {
      name: 'Market Research',
      category: 'R&D & Engineering',
      icon: BarChart3,
      description: 'Scientific analysis of competitor platforms, global market demand, and pricing optimization scripts.',
      highlights: ['Competitor feature logs', 'Price elasticity code', 'Consumer surveys', 'Global market sizing']
    },
    {
      name: 'Software Development',
      category: 'R&D & Engineering',
      icon: FileCode,
      description: 'Building custom enterprise software, mobile applications, and high-load web backends.',
      highlights: ['Microservice design', 'Native iOS/Android build', 'Continuous CI/CD hooks', 'Robust API design']
    },
    {
      name: 'Enterprise Systems Integration',
      category: 'R&D & Engineering',
      icon: Network,
      description: 'Connecting separate database systems, legacy machines, and cloud services using highly secure middleware API layers.',
      highlights: ['Middleware API builds', 'Enterprise Service Bus', 'SOAP-to-REST mappings', 'Real-time message queues']
    }
  ];

  // Filtered and Searched list
  const filteredServices = servicesData.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBookService = (serviceName) => {
    setBookingService(serviceName);
    setActiveView('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLearnMore = (service) => {
    setModalService(service);
  };

  return (
    <section id="services" className="py-24 bg-gray-900/40 relative border-y border-white/5">
      {/* Decorative radial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yofs-blue/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-yofs-blue/10 border border-yofs-blue-neon/20">
            <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon"></span>
            <span className="text-[10px] font-bold tracking-widest text-yofs-blue-neon uppercase">Our Domain Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Future-Proof Enterprise Solutions
          </h2>
          <p className="text-gray-400 font-light text-sm sm:text-base">
            We deliver state-of-the-art telecommunications and cognitive AI models designed to optimize business operations, fortify cybersecurity, and scale digital systems globally.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          {/* Categories Horizontal Scroller */}
          <div className="flex overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800 space-x-2 -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                  selectedCategory === cat 
                    ? 'bg-yofs-blue text-white shadow-md shadow-yofs-blue/20' 
                    : 'bg-slate-900/80 text-gray-400 hover:text-white border border-white/5 hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-yofs-blue-neon transition-colors"
            />
            <Search className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => {
              const IconComp = service.icon;
              return (
                <div 
                  key={service.name} 
                  className="glass-panel rounded-2xl p-6 flex flex-col justify-between glass-card-hover group relative overflow-hidden"
                >
                  {/* Subtle inner blue top border on hover */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-yofs-blue to-yofs-blue-neon transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>

                  <div className="space-y-4">
                    {/* Icon Container */}
                    <div className="w-12 h-12 rounded-xl bg-yofs-blue/10 border border-yofs-blue-neon/20 flex items-center justify-center text-yofs-blue-neon group-hover:scale-110 group-hover:bg-yofs-blue/20 transition-all duration-300">
                      <IconComp size={22} className="group-hover:rotate-12 transition-transform duration-300" />
                    </div>

                    {/* Content */}
                    <div className="space-y-1.5">
                      <span className="text-[9px] uppercase tracking-wider text-yofs-blue-neon font-bold">
                        {service.category}
                      </span>
                      <h3 className="text-lg font-bold text-white group-hover:text-yofs-blue-neon transition-colors duration-300">
                        {service.name}
                      </h3>
                      <p className="text-gray-400 font-light text-xs line-clamp-3 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/5">
                    <button
                      onClick={() => handleLearnMore(service)}
                      className="text-xs font-semibold text-gray-400 hover:text-white flex items-center space-x-1 transition-colors"
                    >
                      <span>Learn More</span>
                      <ChevronRight size={14} />
                    </button>
                    <button
                      onClick={() => handleBookService(service.name)}
                      className="text-[11px] font-bold text-yofs-blue-neon uppercase tracking-wider hover:text-white flex items-center space-x-1.5 transition-colors"
                    >
                      <span>Book Service</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-900/30 rounded-2xl border border-white/5">
            <p className="text-gray-400 text-sm">No services found matching "{searchTerm}".</p>
          </div>
        )}
      </div>

      {/* Expanded Service Detail Modal */}
      {modalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-lg rounded-3xl p-6 relative overflow-hidden animate-scale-up border border-yofs-blue-neon/30">
            {/* Modal Glow Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-yofs-blue/20 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Close button */}
            <button
              onClick={() => setModalService(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-yofs-blue/15 border border-yofs-blue-neon/30 flex items-center justify-center text-yofs-blue-neon">
                  {React.createElement(modalService.icon, { size: 28 })}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-yofs-blue-neon bg-yofs-blue/10 px-2 py-0.5 rounded">
                    {modalService.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">{modalService.name}</h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 font-light text-sm leading-relaxed">
                {modalService.description}
              </p>

              {/* Technical Highlights */}
              <div className="space-y-2.5">
                <h4 className="text-xs uppercase font-bold tracking-widest text-white">Technical Offerings</h4>
                <div className="grid grid-cols-2 gap-2">
                  {modalService.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-center space-x-2 text-xs text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon"></span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex items-center space-x-3 pt-4 border-t border-white/5">
                <button
                  onClick={() => {
                    handleBookService(modalService.name);
                    setModalService(null);
                  }}
                  className="flex-1 py-3 px-4 bg-yofs-blue hover:bg-yofs-blue-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors text-center"
                >
                  Book Service Consultation
                </button>
                <button
                  onClick={() => setModalService(null)}
                  className="flex-1 py-3 px-4 glass-panel hover:bg-white/5 text-gray-300 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-center border border-white/10"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
