import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Code2, 
  Smartphone, 
  Monitor, 
  Globe, 
  Cpu, 
  Cloud, 
  Zap, 
  Layers, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin,
  CheckCircle2,
  Menu,
  X,
  Database,
  Terminal,
  Server,
  Box,
  Layout,
  GitBranch,
  PlayCircle,
  Settings,
  ArrowUp,
  Activity,
  BarChart3,
  Lock,
  Search,
  Share2,
  ExternalLink,
  Eye,
  ChevronLeft,
  ChevronRight,
  Laptop
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  version: string;
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  features: string[];
  demoUrl: string;
}

// --- Data ---
const projectsData: Project[] = [
  {
    id: 1,
    title: "Nebula Dashboard",
    version: "v2.0",
    shortDesc: "Real-time data visualization platform for smart city infrastructure monitoring.",
    fullDesc: "A comprehensive dashboard for monitoring urban infrastructure metrics in real-time. Built to handle millions of data points with sub-second latency, providing city planners with actionable insights via WebGL-powered 3D visualizations.",
    tags: ["React", "WebGL", "Node.js", "Socket.io"],
    features: ["Real-time 3D City Maps", "IoT Sensor Aggregation", "Predictive Analytics"],
    demoUrl: "https://example.com"
  },
  {
    id: 2,
    title: "Quantum Commerce",
    version: "v1.5",
    shortDesc: "Next-gen e-commerce headless architecture with AI recommendations.",
    fullDesc: "A headless e-commerce solution designed for speed and scalability. Integrates AI-driven product recommendations and a decentralized inventory management system to serve global markets.",
    tags: ["Next.js", "GraphQL", "Stripe", "PostgreSQL"],
    features: ["AI Personalization", "Headless CMS Integration", "Global Edge Caching"],
    demoUrl: "https://example.com"
  },
  {
    id: 3,
    title: "Cyber Medic",
    version: "v3.1",
    shortDesc: "Telehealth platform with encrypted video and secure patient records.",
    fullDesc: "Secure telehealth platform ensuring HIPAA compliance. Features high-quality encrypted video calls, integrated prescription management, and AI-assisted symptom analysis for remote diagnostics.",
    tags: ["WebRTC", "TypeScript", "Redis", "Docker"],
    features: ["E2E Encrypted Video", "Digital Prescriptions", "AI Symptom Checker"],
    demoUrl: "https://example.com"
  }
];

// --- Animation Components ---

const Reveal = ({ children, className = "", delay = 0 }: { children?: React.ReactNode, className?: string, delay?: number, key?: React.Key }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 cubic-bezier(0.17, 0.55, 0.55, 1) ${isVisible ? 'opacity-100 translate-y-0 filter blur-0' : 'opacity-0 translate-y-12 filter blur-sm'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const GridBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none">
    <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-950/50 to-navy-950"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-500/10 rounded-full blur-[120px]"></div>
  </div>
);

const ParticleNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
    const particleCount = width < 768 ? 40 : 80;
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.5
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.fillStyle = `rgba(59, 130, 246, ${0.4})`;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx*dx + dy*dy);

          if (dist < 120) {
             ctx.beginPath();
             ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * (1 - dist/120)})`;
             ctx.lineWidth = 0.5;
             ctx.moveTo(p.x, p.y);
             ctx.lineTo(p2.x, p2.y);
             ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[1] pointer-events-none" />;
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 p-3 rounded-full bg-electric-600/80 backdrop-blur-md border border-white/20 text-white shadow-lg shadow-electric-500/30 transition-all duration-300 hover:bg-electric-500 hover:scale-110 group ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
    </button>
  );
};

// --- Reusable Components ---

const Section = ({ children, className = "", id = "" }: { children?: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden z-10 ${className}`}>
    {children}
  </section>
);

const GlassCard = ({ children, className = "", hoverEffect = true }: { children?: React.ReactNode, className?: string, hoverEffect?: boolean }) => (
  <div className={`glass-panel rounded-2xl p-6 transition-all duration-500 ${hoverEffect ? 'hover:translate-y-[-5px] hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] hover:border-electric-400/50' : ''} ${className}`}>
    {children}
  </div>
);

const Button = ({ children, variant = "primary", className = "", onClick }: { children?: React.ReactNode, variant?: "primary" | "secondary", className?: string, onClick?: () => void }) => {
  const baseStyle = "px-8 py-3 rounded-xl font-medium transition-all duration-300 flex justify-center cursor-pointer relative overflow-hidden group tracking-wide";
  const variants = {
    primary: "bg-electric-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:bg-electric-500 border border-electric-400/20",
    secondary: "bg-navy-900/50 border border-electric-500/30 text-electric-400 hover:bg-electric-500/10 hover:border-electric-400/60 hover:text-white"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out"></div>
      <span className="relative flex items-center gap-2 whitespace-nowrap">{children}</span>
    </button>
  );
};

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <Reveal className="mb-20 text-center z-10 relative">
    <div className="inline-block mb-4 px-4 py-1 rounded-full bg-electric-900/30 border border-electric-500/30 text-electric-400 text-xs font-bold tracking-[0.2em] uppercase shadow-[0_0_10px_rgba(59,130,246,0.2)]">
      {title.split(" ")[0]}
    </div>
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
      {title}
    </h2>
    {subtitle && <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">{subtitle}</p>}
  </Reveal>
);

const Badge = ({ children }: { children?: React.ReactNode, key?: React.Key }) => (
  <span className="px-2 py-1 rounded-md text-[10px] font-bold bg-electric-500/10 text-electric-400 border border-electric-500/20 uppercase tracking-wider">
    {children}
  </span>
);

// --- Component: ProjectModal ---
const ProjectModal = ({ project, onClose }: { project: Project, onClose: () => void }) => {
  const [viewMode, setViewMode] = useState<'details' | 'preview'>('details');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; }
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-navy-950/90 backdrop-blur-sm animate-in fade-in duration-300" 
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-5xl h-[85vh] bg-navy-900 border border-electric-500/30 rounded-2xl shadow-[0_0_50px_rgba(37,99,235,0.3)] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-navy-950/50">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              {project.title} 
              <span className="text-xs px-2 py-1 rounded bg-electric-500/20 text-electric-400 border border-electric-500/30 font-mono">
                {project.version}
              </span>
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <X size={24} className="text-slate-400 hover:text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-hidden relative bg-navy-900/50">
           {viewMode === 'details' ? (
             <div className="h-full overflow-y-auto p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                   <div className="aspect-video w-full rounded-xl bg-navy-950 border border-white/5 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Monitor size={64} className="text-electric-500/30" />
                      </div>
                      <div className="absolute bottom-4 right-4 flex gap-2">
                         <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                         <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse delay-75"></div>
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse delay-150"></div>
                      </div>
                   </div>
                   
                   <div className="flex flex-wrap gap-2">
                     {project.tags.map(tag => (
                       <span key={tag} className="px-3 py-1 rounded-full text-xs font-mono border border-electric-500/20 bg-electric-500/5 text-electric-300">
                         {tag}
                       </span>
                     ))}
                   </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Project Brief</h3>
                    <p className="text-slate-400 leading-relaxed">
                      {project.fullDesc}
                    </p>
                  </div>
                  
                  <div>
                     <h3 className="text-lg font-bold text-white mb-3">Key Features</h3>
                     <ul className="space-y-2">
                       {project.features.map((feature, i) => (
                         <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                           <CheckCircle2 size={16} className="text-electric-400 mt-0.5 shrink-0" />
                           {feature}
                         </li>
                       ))}
                     </ul>
                  </div>
                </div>
             </div>
           ) : (
             <div className="w-full h-full bg-white relative">
                <iframe src={project.demoUrl} className="w-full h-full border-0" title="Project Preview" />
                <div className="absolute top-4 right-4 bg-black/50 translucent px-3 py-1 rounded text-white text-xs backdrop-blur-md pointer-events-none">
                  Live Preview
                </div>
             </div>
           )}
        </div>

        <div className="p-6 border-t border-white/10 bg-navy-950/50 flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex gap-4 w-full md:w-auto">
             <Button 
               variant={viewMode === 'preview' ? 'primary' : 'secondary'} 
               onClick={() => setViewMode(viewMode === 'preview' ? 'details' : 'preview')}
               className="!py-2 !px-4 text-sm flex-1 md:flex-none"
             >
               {viewMode === 'preview' ? <><Layout size={16}/> Back to Details</> : <><PlayCircle size={16}/> Live Preview (Iframe)</>}
             </Button>
             
             <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none">
               <Button variant="secondary" className="!py-2 !px-4 text-sm w-full">
                 <ExternalLink size={16}/> Open New Tab
               </Button>
             </a>
           </div>
           
           <button onClick={onClose} className="text-slate-500 hover:text-white text-sm font-medium transition-colors hidden md:block">
             Press ESC to Close
           </button>
        </div>

      </div>
    </div>
  );
};


// --- Component: WorkflowPipeline ---
const WorkflowPipeline = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { num: "01", title: "Discovery", desc: "Requirements & Strategy", icon: <Search size={20} /> },
    { num: "02", title: "Design", desc: "UI/UX & Architecture", icon: <Layout size={20} /> },
    { num: "03", title: "Develop", desc: "Code & Implementation", icon: <Terminal size={20} /> },
    { num: "04", title: "Assurance", desc: "Testing & Security", icon: <CheckCircle2 size={20} /> },
    { num: "05", title: "Deploy", desc: "Launch & Scale", icon: <Globe size={20} /> },
  ];

  return (
    <div className="relative my-10">
      <div className="absolute top-7 left-[10%] right-[10%] h-[2px] bg-navy-800 hidden md:block"></div>
      
      <div 
        className="absolute top-7 left-[10%] h-[2px] bg-electric-500 hidden md:block transition-all duration-700 ease-in-out shadow-[0_0_10px_rgba(59,130,246,0.8)]"
        style={{ width: `${(activeStep / (steps.length - 1)) * 80}%` }}
      ></div>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
        {steps.map((step, idx) => {
          const isActive = idx === activeStep;
          const isPast = idx < activeStep;
          const isFuture = idx > activeStep;

          return (
            <Reveal key={idx} delay={idx * 150} className="relative group">
              {idx !== steps.length - 1 && (
                <div className="md:hidden absolute left-[27px] top-[56px] h-[calc(100%+24px)] w-0.5 bg-navy-800">
                   <div className={`w-full bg-electric-500 transition-all duration-500 ${!isFuture ? 'h-full' : 'h-0'}`}></div>
                </div>
              )}
              
              <div className="flex flex-row md:flex-col items-start md:items-center gap-4 md:gap-6 text-left md:text-center">
                <div className="relative shrink-0">
                  <div className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-500 z-10 relative
                    ${isActive 
                      ? 'bg-electric-600 border-electric-400 text-white shadow-[0_0_30px_rgba(59,130,246,0.6)] scale-110' 
                      : isPast
                        ? 'bg-navy-950 border-electric-500 text-electric-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]'
                        : 'bg-navy-950 border-white/10 text-slate-600'
                    }
                  `}>
                    {step.icon}
                  </div>
                   {isActive && (
                     <div className="absolute inset-0 rounded-full bg-electric-500/30 animate-ping"></div>
                   )}
                </div>
                
                <div className="pt-2 md:pt-0">
                  <div className={`text-xs font-bold mb-1 font-mono tracking-wider transition-colors duration-300 ${isFuture ? 'text-slate-700' : 'text-electric-400'}`}>
                    {step.num}
                  </div>
                  <h4 className={`text-lg font-bold mb-2 transition-colors duration-300 ${isFuture ? 'text-slate-600' : 'text-white'}`}>
                    {step.title}
                  </h4>
                  <p className={`text-xs leading-relaxed max-w-[150px] md:mx-auto transition-colors duration-300 ${isFuture ? 'text-slate-700' : 'text-slate-400'}`}>
                    {step.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
};

// --- Component: HeroSystemVisual (Tối ưu hóa gọn gàng trên Mobile) ---
const HeroSystemVisual = () => {
  return (
    <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center mt-4 md:mt-0">
      
      {/* Central Core Sphere - Rất nhỏ trên mobile */}
      <div className="relative w-24 h-24 md:w-48 md:h-48 z-20">
        <div className="absolute inset-0 rounded-full sphere-glow animate-float"></div>
        <div className="absolute inset-2 rounded-full border-2 border-electric-400/30 blur-[1px] animate-spin-slow"></div>
        <div className="absolute inset-6 rounded-full border border-white/20 blur-[1px] animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }}></div>
      </div>

      <svg className="absolute inset-0 w-full h-full z-0 hidden md:block pointer-events-none overflow-visible">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
            <stop offset="50%" stopColor="rgba(59, 130, 246, 0.6)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0.1)" />
          </linearGradient>
        </defs>
        <path d="M 50% 50% C 30% 50%, 30% 20%, 25% 20%" stroke="url(#lineGradient)" strokeWidth="1.5" fill="none" className="opacity-60" />
        <path d="M 50% 50% C 70% 50%, 70% 25%, 75% 25%" stroke="url(#lineGradient)" strokeWidth="1.5" fill="none" className="opacity-60" />
        <path d="M 50% 50% C 30% 50%, 30% 80%, 25% 80%" stroke="url(#lineGradient)" strokeWidth="1.5" fill="none" className="opacity-60" />
        <path d="M 50% 50% C 70% 50%, 70% 75%, 75% 75%" stroke="url(#lineGradient)" strokeWidth="1.5" fill="none" className="opacity-60" />
      </svg>

      {/* Satellite Cards - Sắp xếp đối xứng gần trung tâm hơn trên mobile */}
      
      {/* 1. Workflows - Top Left */}
      <div className="absolute top-[5%] left-[5%] md:top-[10%] md:left-[10%] z-20 animate-float" style={{ animationDelay: '1s' }}>
        <GlassCard className="w-32 md:w-64 p-2 md:p-4 !bg-navy-900/80 !border-electric-500/30">
          <div className="flex justify-between items-center mb-1 md:mb-3">
            <span className="text-[8px] md:text-xs text-slate-400 font-bold uppercase">Workflows</span>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
          </div>
          <div className="flex items-center gap-2 bg-navy-800/50 p-1 md:p-2 rounded border border-white/5">
            <CheckCircle2 size={8} className="text-electric-400" />
            <div className="h-0.5 md:h-1.5 w-16 md:w-24 bg-electric-900 rounded-full overflow-hidden">
               <div className="h-full w-[80%] bg-electric-500 rounded-full"></div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* 2. Analytics - Top Right */}
      <div className="absolute top-[10%] right-[5%] md:top-[15%] md:right-[8%] z-20 animate-float" style={{ animationDelay: '2s' }}>
        <GlassCard className="w-32 md:w-56 p-2 md:p-4 !bg-navy-900/80 !border-electric-500/30">
           <div className="flex justify-between items-center mb-1 md:mb-3">
            <span className="text-[8px] md:text-xs text-slate-400 font-bold uppercase">Analytics</span>
            <span className="text-[8px] md:text-xs text-green-400">+24%</span>
          </div>
          <div className="flex items-end gap-0.5 md:gap-1 h-6 md:h-12">
            {[40, 70, 45, 90, 65, 85].map((h, i) => (
              <div key={i} className="flex-1 bg-electric-500/20 rounded-t-[1px] relative overflow-hidden" style={{ height: `${h}%` }}>
                <div className="absolute bottom-0 w-full bg-electric-500 h-full"></div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* 3. Deploy - Bottom Left (Đẩy cao hẳn lên để chừa chỗ cho Scroll Indicator) */}
      <div className="absolute bottom-[28%] left-[5%] md:bottom-[20%] md:left-[8%] z-20 animate-float" style={{ animationDelay: '0.5s' }}>
        <GlassCard className="w-32 md:w-60 p-2 md:p-4 !bg-navy-900/80 !border-electric-500/30">
          <div className="flex justify-between items-center mb-1 md:mb-2">
            <span className="text-[8px] md:text-xs text-slate-400 font-bold uppercase">Deploy</span>
            <Activity size={8} className="text-electric-400" />
          </div>
          <div className="font-mono text-[7px] md:text-xs text-electric-300 mb-1 md:mb-2">> git push origin</div>
          <div className="w-full h-0.5 md:h-1 bg-navy-800 rounded-full overflow-hidden">
            <div className="h-full bg-electric-500 w-[75%] shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
          </div>
        </GlassCard>
      </div>

      {/* 4. Security - Bottom Right (Đẩy cao lên) */}
      <div className="absolute bottom-[22%] right-[5%] md:bottom-[15%] md:right-[12%] z-20 animate-float" style={{ animationDelay: '1.5s' }}>
        <GlassCard className="w-32 md:w-52 p-2 md:p-4 !bg-navy-900/80 !border-electric-500/30">
          <div className="flex items-center gap-1.5 md:gap-3 mb-1 md:mb-3">
             <div className="w-4 h-4 md:w-8 md:h-8 rounded bg-electric-500/20 flex items-center justify-center text-electric-400">
               <Lock size={8} />
             </div>
             <div className="text-[8px] md:text-xs font-bold text-white uppercase">Security</div>
          </div>
          <div className="flex gap-1">
            <div className="px-1 py-0.5 rounded bg-navy-800 border border-white/5 text-[6px] md:text-[10px] text-slate-400">TLS 1.3</div>
            <div className="px-1 py-0.5 rounded bg-navy-800 border border-white/5 text-[6px] md:text-[10px] text-slate-400">RSA</div>
          </div>
        </GlassCard>
      </div>
      
    </div>
  );
};

// --- Main Application ---

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-200 selection:bg-electric-500/30 relative font-sans">
      <GridBackground />
      <ParticleNetwork />
      
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeModal} />
      )}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 backdrop-blur-md h-20">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <div className="w-9 h-9 rounded-lg bg-electric-600 flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              <Code2 size={20} className="text-white" />
            </div>
            <span className="text-white">NOVASOFT</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            {['Services', 'Team', 'Projects', 'Process'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-electric-400 transition-colors uppercase text-xs tracking-widest"
              >
                {item}
              </button>
            ))}
            <Button variant="primary" className="!px-6 !py-2 text-xs uppercase font-bold" onClick={() => scrollToSection('contact')}>
              Let's Talk
            </Button>
          </div>

          <button className="md:hidden text-slate-300" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-navy-950/95 border-b border-white/10 p-6 flex flex-col gap-4">
            {['Services', 'Team', 'Projects', 'Process'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-left py-2 text-slate-300 hover:text-electric-400 uppercase text-sm tracking-wider"
              >
                {item}
              </button>
            ))}
            <Button variant="primary" className="w-full" onClick={() => scrollToSection('contact')}>Let's Talk</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col pt-24 md:pt-32 pb-12 overflow-hidden z-10">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-8 md:gap-12 flex-grow">
          
          <div className="lg:w-1/2 text-center lg:text-left z-30">
            <Reveal>
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-electric-500/30 bg-electric-900/20 text-electric-400 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-4 md:mb-6">
                 <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-500"></span>
                  </span>
                  System Operational
               </div>
            </Reveal>
            
            <Reveal delay={200}>
              <h1 className="text-4xl md:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight tracking-tight">
                Architecting <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-400 via-electric-500 to-purple-500">
                  Digital Future
                </span>
              </h1>
            </Reveal>
            
            <Reveal delay={400}>
              <p className="text-slate-400 text-base md:text-lg mb-6 md:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Vietnam-based high-performance dev unit building scalable ecosystems and robust automation.
              </p>
            </Reveal>
            
            <Reveal delay={600} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 md:gap-4">
              <Button onClick={() => scrollToSection('projects')} className="w-full sm:w-auto">
                Explore <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" onClick={() => scrollToSection('contact')} className="w-full sm:w-auto">
                Initialize Project
              </Button>
            </Reveal>
          </div>

          <div className="lg:w-1/2 w-full flex-grow flex items-center justify-center">
            <Reveal delay={300} className="w-full">
              <HeroSystemVisual />
            </Reveal>
          </div>
        </div>
        
        {/* Scroll Indicator - Discreet and positioned at the absolute bottom */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-0 pointer-events-none opacity-30">
          <div className="flex flex-col items-center justify-center gap-1 animate-pulse">
            <span className="text-[8px] uppercase tracking-[0.4em] text-electric-400/80 font-bold">Scroll Down</span>
            <div className="w-[1px] h-6 bg-gradient-to-b from-electric-500/50 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* 2. Services Grid */}
      <Section id="services" className="">
        <SectionTitle 
          title="Core Capabilities" 
          subtitle="Deploying advanced solutions across the digital spectrum."
        />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <Globe size={28} />, title: "Full-Stack Web", desc: "Next.js & React ecosystems built for speed and SEO." },
            { icon: <Smartphone size={28} />, title: "Mobile Engineering", desc: "Native-grade performance with React Native." },
            { icon: <Laptop size={28} />, title: "Full-Stack Desktop", desc: "High-performance cross-platform apps using Electron and Tauri." },
            { icon: <Box size={28} />, title: "3D & WebGL", desc: "Interactive 3D experiences powered by Three.js." },
            { icon: <Zap size={28} />, title: "Workflow Automation", desc: "Custom n8n pipelines to eliminate manual tasks." },
            { icon: <Cloud size={28} />, title: "Cloud Architecture", desc: "Serverless scalable backends on AWS & Supabase." },
            { icon: <Layout size={28} />, title: "Product Design", desc: "Futuristic UI/UX ensuring high user engagement." }
          ].map((service, index) => (
            <Reveal key={index} delay={index * 100}>
              <GlassCard className="group relative overflow-hidden h-full hover:bg-navy-800 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  {service.icon}
                </div>
                <div className="w-12 h-12 rounded bg-navy-900 border border-electric-500/20 text-electric-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-electric-500/20 pl-3">
                  {service.desc}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. Team Stats */}
      <Section id="team" className="">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          <Reveal className="md:col-span-2 md:row-span-2">
            <GlassCard className="relative h-full flex flex-col justify-between overflow-hidden !bg-gradient-to-br from-navy-900 to-navy-950">
              <div className="absolute top-0 right-0 w-64 h-64 bg-electric-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div>
                 <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-electric-500/10 rounded-lg text-electric-400 border border-electric-500/20">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Global Reach</h3>
                      <p className="text-xs text-electric-400 uppercase tracking-wider">Ho Chi Minh City</p>
                    </div>
                 </div>
                <h3 className="text-3xl font-bold text-white mb-4 leading-tight">Engineered for <br/>Excellence.</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  We bridge the gap between complex backend logic and stunning frontend visuals. Cohesive unit, clean code, sharp designs.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-3 rounded bg-navy-950 border border-white/5">
                   <div className="text-2xl font-bold text-white">100%</div>
                   <div className="text-[10px] text-slate-500 uppercase">Commitment</div>
                </div>
                <div className="p-3 rounded bg-navy-950 border border-white/5">
                   <div className="text-2xl font-bold text-white">24/7</div>
                   <div className="text-[10px] text-slate-500 uppercase">Support</div>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={200}>
            <GlassCard className="h-full flex flex-col justify-center items-center text-center !bg-navy-900">
              <div className="text-4xl font-bold text-white mb-1">7+</div>
              <div className="text-electric-400 text-[10px] font-bold tracking-widest uppercase">Years Exp</div>
            </GlassCard>
          </Reveal>

          <Reveal delay={300}>
            <GlassCard className="h-full flex flex-col justify-center items-center text-center !bg-navy-900">
              <div className="text-4xl font-bold text-white mb-1">40+</div>
              <div className="text-electric-400 text-[10px] font-bold tracking-widest uppercase">Projects</div>
            </GlassCard>
          </Reveal>

          <Reveal delay={400} className="md:col-span-2">
            <GlassCard className="h-full flex items-center justify-between p-8 relative overflow-hidden group">
               <div className="relative z-10 max-w-xs">
                 <h4 className="text-lg font-bold text-white mb-1">Quality First</h4>
                 <p className="text-xs text-slate-400">Strict code reviews and automated testing pipelines.</p>
               </div>
               <div className="relative z-10 text-electric-500/20">
                 <Cpu size={64} />
               </div>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      {/* 5. Featured Projects */}
      <Section id="projects" className="">
        <SectionTitle 
          title="Project Database" 
          subtitle="Selected case studies of high-impact digital products."
        />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <Reveal key={project.id} delay={index * 150}>
              <div 
                onClick={() => handleProjectClick(project)}
                className="group rounded-xl overflow-hidden bg-navy-900 border border-white/5 relative hover:border-electric-500/50 transition-all duration-300 cursor-pointer"
              >
                <div className="h-48 bg-navy-950 relative overflow-hidden">
                   <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                     <Monitor size={48} className="text-electric-500/20 group-hover:scale-110 transition-transform duration-500" />
                   </div>
                   <div className="absolute bottom-3 left-3 flex gap-2">
                     {project.tags.slice(0, 2).map(tag => (
                        <Badge key={tag}>{tag}</Badge>
                     ))}
                   </div>
                   <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     <Button variant="secondary" className="scale-90 group-hover:scale-100 transition-transform text-xs">
                       View Specs
                     </Button>
                   </div>
                </div>
                
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                    <div className="text-xs text-green-400 font-mono">{project.version}</div>
                  </div>
                  <p className="text-slate-400 text-xs mb-4 leading-relaxed border-l-2 border-white/10 pl-3">
                    {project.shortDesc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 6. Workflow */}
      <Section id="process" className="">
        <SectionTitle title="Execution Pipeline" subtitle="Agile methodology refined for velocity and precision." />
        <div className="max-w-7xl mx-auto">
          <WorkflowPipeline />
        </div>
      </Section>

      {/* 8. CTA */}
      <Section id="contact" className="relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to <span className="text-electric-400">Initialize?</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
              Transform your concept into reality. Our team is standing by.
            </p>
          </Reveal>
          <Reveal delay={400}>
             <Button variant="primary" className="text-lg px-12 py-4 mx-auto">
               Start Collaboration
             </Button>
          </Reveal>
        </div>
      </Section>

      {/* 9. Footer */}
      <footer className="bg-navy-950 border-t border-white/5 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-xl text-white mb-2">
              <Code2 className="text-electric-500" /> NOVASOFT
            </div>
            <div className="text-slate-500 text-[10px] uppercase tracking-wider flex items-center gap-1.5">
              <MapPin size={12} /> Ho Chi Minh City, Vietnam
            </div>
          </div>
          
          <div className="flex gap-4">
            {[Github, Linkedin, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded bg-navy-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-electric-400 transition-all duration-300">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center text-slate-700 text-[10px] uppercase tracking-widest">
          © {new Date().getFullYear()} NovaSoft. All systems operational.
        </div>
      </footer>
      <ScrollToTop />
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}