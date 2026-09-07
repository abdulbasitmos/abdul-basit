import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, ExternalLink, ArrowRight, Briefcase, Heart, Cpu, Clock, BookOpen, Star, Search, Sparkles, Eye, X, Maximize2, RefreshCw, Globe } from 'lucide-react';
import TiltCard from './TiltCard';
import img1 from './project/Screenshot 2026-06-29 000919.png';
import img2 from './project/Screenshot 2026-08-31 153930.png';
import img3 from './project/bbq_a_preview.png';
import vid1 from './project/Screen Recording 2026-06-29 001150.mp4';
import vid2 from './project/Screen Recording 2026-06-29 001352.mp4';

// Graphic Design Assets
import g1 from '../assets/graphic-project/232+ Pharmaceutical Website Design Ideas.jpg';
import g2 from '../assets/graphic-project/C_Ronaldo The GOAT _ The Legend _.jpg';
import g3 from '../assets/graphic-project/download (1).jpg';
import g4 from '../assets/graphic-project/download (2).jpg';
import g5 from '../assets/graphic-project/download.jpg';
import g6 from '../assets/graphic-project/Effortless Healthcare Management (1).jpg';
import g7 from '../assets/graphic-project/Effortless Healthcare Management.jpg';
import g8 from '../assets/graphic-project/Fast Food Flyer _ Banner Template _ EPS Free Download - Pikbest.jpg';
import g9 from '../assets/graphic-project/Minimalist Headphones Poster Design _ Modern Advertising Graphic.jpg';
import g10 from '../assets/graphic-project/Mira scent poster design for a prefume brand.jpg';

const PROJECTS = [
  {
    title: 'BBQ A — Northeastern & Wagyu',
    description: 'Luxury Chinese BBQ & Wagyu Lounge web experience with interactive menu & table booking engine.',
    image: img3,
    badge: '🔥 FEATURED',
    category: 'web',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion'],
    liveUrl: 'https://bbq-a.vercel.app/',
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Gbemmy Fashion E-Commerce',
    description: 'Modern high-fashion retail shopfront featuring dynamic product catalog & seamless checkout flow.',
    image: img2,
    badge: '🛍️ E-COMMERCE',
    category: 'web',
    tech: ['React', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://gbemmy.vercel.app/',
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'BashcareHub Medical Platform',
    description: 'Comprehensive digital healthcare ecosystem for appointment scheduling, patient records & tele-health.',
    image: img1,
    badge: '🏥 HEALTHCARE',
    category: 'web',
    tech: ['React', 'Tailwind CSS', 'Node.js'],
    liveUrl: 'https://bashcare-hub-frontend.vercel.app/',
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Trinity Pixel Hub',
    description: 'Agency showcase web portal built with Next.js, immersive micro-interactions & fluid animations.',
    video: vid1,
    badge: '⚡ AGENCY',
    category: 'web',
    tech: ['Next.js', 'Framer Motion', 'Tailwind'],
    liveUrl: 'https://trinity-pixel-hub-3kc9.vercel.app/',
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Interactive UI Experience',
    description: 'Cutting-edge 3D interactive web experiment leveraging Three.js shaders and GSAP timeline physics.',
    video: vid2,
    badge: '🎨 EXPERIMENTAL',
    category: 'web',
    tech: ['React', 'Three.js', 'GSAP'],
    liveUrl: '#',
    githubUrl: '#',
    inProgress: false
  }
];

const GRAPHIC_PROJECTS = [
  {
    title: 'Pharmaceutical Website UI Design',
    image: g1,
    category: 'graphic',
    tech: ['UI/UX Design', 'Figma', 'Web Design'],
    liveUrl: g1,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'CR7 Legend Sports Poster',
    image: g2,
    category: 'graphic',
    tech: ['Graphic Design', 'Photoshop', 'Branding'],
    liveUrl: g2,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Effortless Healthcare Management UI',
    image: g6,
    category: 'graphic',
    tech: ['Healthcare UX', 'UI Design', 'Figma'],
    liveUrl: g6,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Healthcare Dashboard Layout',
    image: g7,
    category: 'graphic',
    tech: ['Dashboard UI', 'Figma', 'UX Research'],
    liveUrl: g7,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Fast Food Flyer Poster',
    image: g8,
    category: 'graphic',
    tech: ['Flyer Design', 'Illustrator', 'Marketing'],
    liveUrl: g8,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Minimalist Headphones Ad Poster',
    image: g9,
    category: 'graphic',
    tech: ['Advertising Design', 'Branding', 'Photoshop'],
    liveUrl: g9,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Mira Scent Perfume Brand Poster',
    image: g10,
    category: 'graphic',
    tech: ['Product Design', 'Branding', 'Photoshop'],
    liveUrl: g10,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Creative Layout Graphic 1',
    image: g5,
    category: 'graphic',
    tech: ['Creative Design', 'Illustrator'],
    liveUrl: g5,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Creative Layout Graphic 2',
    image: g3,
    category: 'graphic',
    tech: ['Graphic Design', 'Photoshop'],
    liveUrl: g3,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Creative Layout Graphic 3',
    image: g4,
    category: 'graphic',
    tech: ['Graphic Design', 'Illustrator'],
    liveUrl: g4,
    githubUrl: '#',
    inProgress: false
  }
];

const STATS = [
  { icon: Briefcase, label: 'Completed Projects', value: '25+', color: 'text-pink-500' },
  { icon: Heart, label: 'Git Commits', value: '1000+', color: 'text-blue-500' },
  { icon: Cpu, label: 'Technologies', value: '15+', color: 'text-purple-500' },
  { icon: Clock, label: 'Years Experience', value: '2+', color: 'text-cyan-500' },
  { icon: BookOpen, label: 'Learning New Things', value: '24/7', color: 'text-blue-400' },
  { icon: Star, label: 'Client Satisfaction', value: '100%', color: 'text-green-400' },
];

export default function Projects({ theme = 'dark' }) {
  const [activeTab, setActiveTab] = useState('web'); // 'web' or 'graphic'
  const [searchQuery, setSearchQuery] = useState('');
  const [modalItem, setModalItem] = useState(null);
  const isLight = theme === 'light';

  const currentList = activeTab === 'web' ? PROJECTS : GRAPHIC_PROJECTS;

  const filteredProjects = currentList.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  return (
    <section id="projects" className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-2 font-mono text-xs font-semibold tracking-widest uppercase">
            <Sparkles className={`w-4 h-4 ${isLight ? 'text-emerald-700 animate-pulse' : 'text-emerald-400 animate-pulse'}`} />
            <span className={isLight ? 'text-emerald-700' : 'text-emerald-400'}>
              {activeTab === 'web' ? '// FEATURED WEB & FULL-STACK APPLICATIONS' : '// CREATIVE GRAPHIC DESIGN & UI WORK'}
            </span>
          </div>
          <h2 className={`text-4xl sm:text-5xl font-bold font-outfit ${isLight ? 'text-slate-900' : 'text-white'}`}>
            {activeTab === 'web' ? (
              <>Selected <span className={isLight ? 'text-emerald-700' : 'text-emerald-400'}>Works & Apps</span></>
            ) : (
              <>Creative <span className={isLight ? 'text-emerald-700' : 'text-emerald-400'}>Design Portfolio</span></>
            )}
          </h2>
        </motion.div>

        {/* Tab switcher buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <div className={`p-1.5 rounded-2xl border flex items-center gap-1 ${
            isLight ? 'bg-slate-100 border-slate-300' : 'bg-slate-900/80 border-white/10 backdrop-blur-md'
          }`}>
            <button
              onClick={() => setActiveTab('web')}
              className={`px-4 py-2 rounded-xl font-mono text-xs font-semibold transition-all relative cursor-pointer ${
                activeTab === 'web'
                  ? (isLight ? 'bg-white text-emerald-800 shadow-md' : 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]')
                  : (isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white')
              }`}
            >
              Web Applications
            </button>
            <button
              onClick={() => setActiveTab('graphic')}
              className={`px-4 py-2 rounded-xl font-mono text-xs font-semibold transition-all relative cursor-pointer ${
                activeTab === 'graphic'
                  ? (isLight ? 'bg-white text-emerald-800 shadow-md' : 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]')
                  : (isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white')
              }`}
            >
              Graphic Designs
            </button>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-12 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="relative w-full sm:w-80">
          <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${isLight ? 'text-slate-400' : 'text-slate-500'}`} />
          <input
            type="text"
            placeholder="Search by title or tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs font-mono outline-none transition-all ${
              isLight
                ? 'bg-white border-slate-300 focus:border-emerald-600 text-slate-900 placeholder:text-slate-400 shadow-sm'
                : 'bg-slate-900/60 border-white/10 focus:border-emerald-500 text-white placeholder:text-slate-500 focus:ring-1 focus:ring-emerald-500/50'
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs opacity-60 hover:opacity-100 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className={`text-xs font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
          Showing <span className={`font-bold ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>{filteredProjects.length}</span> {activeTab === 'web' ? 'Projects' : 'Designs'}
        </div>
      </motion.div>

      {/* Projects Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab + searchQuery}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24 w-full"
        >
          {filteredProjects.map((project, index) => (
            <TiltCard
              key={project.title + index}
              className={`w-full group rounded-2xl border transition-all duration-500 shadow-md ${
                isLight
                  ? 'border-emerald-500/20 bg-white hover:border-emerald-500/50 hover:shadow-xl'
                  : 'border-white/10 bg-[#080c0e]/80 backdrop-blur-sm hover:border-emerald-500/50 shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.25)]'
              }`}
            >
              <div 
                className={`rounded-2xl overflow-hidden w-full h-full flex flex-col transition-transform duration-300`}
              >
                {/* Media Box */}
                <div className="h-60 overflow-hidden relative bg-[#040608] group/media">
                  {/* Badge */}
                  {project.badge && (
                    <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full text-[10px] font-mono font-extrabold tracking-wider bg-emerald-500 text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.7)] backdrop-blur-md">
                      {project.badge}
                    </div>
                  )}

                  {/* Dark overlay mix blend */}
                  <div className="absolute inset-0 bg-slate-950/20 mix-blend-overlay group-hover:bg-transparent transition-all duration-500 z-10 pointer-events-none"></div>

                  {project.video ? (
                    <video 
                      src={project.video} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                  ) : (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                  )}

                  {/* Action Overlay on Hover */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover/media:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                    {activeTab === 'web' && project.liveUrl !== '#' && (
                      <button
                        onClick={() => setModalItem(project)}
                        className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-bold flex items-center gap-1.5 transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(16,185,129,0.5)] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" /> Quick View
                      </button>
                    )}
                    
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-mono text-xs font-semibold flex items-center gap-1.5 transition-all transform hover:scale-105 backdrop-blur-md cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Launch Site
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className={`text-xl font-bold mb-2 font-outfit ${
                      isLight ? 'text-slate-900 group-hover:text-emerald-700 transition-colors' : 'text-white group-hover:text-emerald-400 transition-colors'
                    }`}>{project.title}</h4>

                    {project.description && (
                      <p className={`text-xs mb-4 line-clamp-2 leading-relaxed font-sans ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                        {project.description}
                      </p>
                    )}
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t, i) => (
                        <span key={i} className={`px-2.5 py-1 text-[11px] font-mono rounded-md border ${
                          isLight ? 'text-emerald-800 bg-emerald-50 border-emerald-200' : 'text-emerald-400/90 bg-emerald-500/10 border-emerald-500/20'
                        }`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`flex items-center justify-between pt-4 border-t ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
                    {activeTab === 'graphic' ? (
                      <a href={project.image} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-1.5 text-xs font-mono font-semibold transition-colors ${
                        isLight ? 'text-slate-600 hover:text-emerald-700' : 'text-slate-400 hover:text-emerald-400'
                      }`}>
                        <ExternalLink className="w-3.5 h-3.5" />
                        View Full Image
                      </a>
                    ) : (
                      <>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-1.5 text-xs font-mono font-semibold transition-colors ${
                          isLight ? 'text-slate-600 hover:text-emerald-700' : 'text-slate-400 hover:text-emerald-400'
                        }`}>
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                        <button
                          onClick={() => setModalItem(project)}
                          className={`flex items-center gap-1 text-xs font-mono font-semibold transition-colors cursor-pointer ${
                            isLight ? 'text-emerald-700 hover:text-emerald-900' : 'text-emerald-400 hover:text-emerald-300'
                          }`}
                        >
                          <Eye className="w-3.5 h-3.5" /> Preview Frame
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Interactive Modal Preview */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setModalItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#080c0e] border border-emerald-500/40 rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.3)] relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="px-6 py-4 border-b border-white/10 bg-slate-900/90 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block cursor-pointer" onClick={() => setModalItem(null)}></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
                  <span className="ml-2 font-mono text-xs text-slate-300 truncate max-w-xs font-semibold">{modalItem.title}</span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={modalItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-bold flex items-center gap-1 transition-all"
                  >
                    Open New Tab <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    onClick={() => setModalItem(null)}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Iframe body */}
              <div className="flex-1 bg-black relative">
                {modalItem.liveUrl && modalItem.liveUrl !== '#' ? (
                  <iframe
                    src={modalItem.liveUrl}
                    title={modalItem.title}
                    className="w-full h-full border-none"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <img src={modalItem.image} alt={modalItem.title} className="max-h-96 object-contain rounded-xl mb-4" />
                    <p className="text-sm font-mono text-slate-300">{modalItem.description}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 p-6 sm:p-8 rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/80 via-blue-900/10 to-slate-900/80 backdrop-blur-md relative overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-blue-500/10 opacity-50"></div>

        {STATS.map((stat, index) => (
          <div key={index} className="flex flex-col items-center sm:items-start text-center sm:text-left z-10 relative">
            <div className={`mb-3 p-3 rounded-xl bg-slate-800/50 border border-white/5 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-xs text-slate-400">{stat.label}</div>
          </div>
        ))}
      </motion.div>
      
    </section>
  );
}

