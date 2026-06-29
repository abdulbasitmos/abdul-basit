import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink, ArrowRight, Briefcase, Heart, Cpu, Clock, BookOpen, Star } from 'lucide-react';
import TiltCard from './TiltCard';
import img1 from './project/Screenshot 2026-06-29 000919.png';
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
    title: 'BashcareHub Medical Platform',
    image: img1,
    tech: ['React', 'Tailwind CSS', 'Node.js'],
    liveUrl: 'https://bashcare-hub-frontend.vercel.app/',
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Dynamic Web Application',
    video: vid1,
    tech: ['Next.js', 'Framer Motion', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    inProgress: true
  },
  {
    title: 'Interactive UI Experience',
    video: vid2,
    tech: ['React', 'Three.js', 'GSAP'],
    liveUrl: '#',
    githubUrl: '#',
    inProgress: true
  }
];

const GRAPHIC_PROJECTS = [
  {
    title: 'Pharmaceutical Website UI Design',
    image: g1,
    tech: ['UI/UX Design', 'Figma', 'Web Design'],
    liveUrl: g1,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'CR7 Legend Sports Poster',
    image: g2,
    tech: ['Graphic Design', 'Photoshop', 'Branding'],
    liveUrl: g2,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Effortless Healthcare Management UI',
    image: g6,
    tech: ['Healthcare UX', 'UI Design', 'Figma'],
    liveUrl: g6,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Healthcare Dashboard Layout',
    image: g7,
    tech: ['Dashboard UI', 'Figma', 'UX Research'],
    liveUrl: g7,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Fast Food Flyer Poster',
    image: g8,
    tech: ['Flyer Design', 'Illustrator', 'Marketing'],
    liveUrl: g8,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Minimalist Headphones Ad Poster',
    image: g9,
    tech: ['Advertising Design', 'Branding', 'Photoshop'],
    liveUrl: g9,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Mira Scent Perfume Brand Poster',
    image: g10,
    tech: ['Product Design', 'Branding', 'Photoshop'],
    liveUrl: g10,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Creative Layout Graphic 1',
    image: g5,
    tech: ['Creative Design', 'Illustrator'],
    liveUrl: g5,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Creative Layout Graphic 2',
    image: g3,
    tech: ['Graphic Design', 'Photoshop'],
    liveUrl: g3,
    githubUrl: '#',
    inProgress: false
  },
  {
    title: 'Creative Layout Graphic 3',
    image: g4,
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

export default function Projects() {
  const [activeTab, setActiveTab] = useState('web'); // 'web' or 'graphic'

  return (
    <section id="projects" className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-2">
            {activeTab === 'web' ? 'FEATURED PROJECTS' : 'GRAPHIC DESIGN WORK'}
          </h3>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            {activeTab === 'web' ? (
              <>Some things <span className="text-purple-500">I've built</span></>
            ) : (
              <>My creative <span className="text-purple-500">graphic designs</span></>
            )}
          </h2>
        </motion.div>

        <motion.button 
          onClick={() => setActiveTab(activeTab === 'web' ? 'graphic' : 'web')}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 text-white text-sm font-medium transition-all group z-10 cursor-pointer"
        >
          {activeTab === 'web' ? 'View Graphic Design Work' : 'Back to Web Projects'}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24 w-full">
        {(activeTab === 'web' ? PROJECTS : GRAPHIC_PROJECTS).map((project, index) => (
          <TiltCard
            key={index}
            className="w-full group rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm hover:border-purple-500/50 transition-colors"
          >
            <div 
              onClick={() => {
                if (activeTab === 'graphic') {
                  window.open(project.image, '_blank', 'noopener,noreferrer');
                } else if (!project.inProgress && project.liveUrl !== '#') {
                  window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
                }
              }}
              className={`rounded-2xl overflow-hidden w-full h-full flex flex-col bg-slate-900/80 transition-transform duration-300 ${!project.inProgress || activeTab === 'graphic' ? 'cursor-pointer hover:bg-slate-900/40' : ''}`}
            >
              {/* Media Box */}
              <div className="h-56 overflow-hidden relative bg-slate-950">
                <div className="absolute inset-0 bg-slate-800/60 mix-blend-overlay group-hover:bg-transparent transition-all duration-500 z-10 pointer-events-none"></div>
                {project.inProgress && (
                  <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-yellow-500/90 text-slate-950 font-bold text-[10px] tracking-wider uppercase rounded-full shadow-[0_0_10px_rgba(234,179,8,0.4)] backdrop-blur-sm">
                    🚧 In Progress
                  </div>
                )}
                {project.video ? (
                  <video 
                    src={project.video} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className={`text-xl font-bold text-white mb-4 ${!project.inProgress || activeTab === 'graphic' ? 'group-hover:text-purple-400 transition-colors' : ''}`}>{project.title}</h4>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-800 rounded-md border border-white/5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10" onClick={(e) => e.stopPropagation()}>
                  {activeTab === 'graphic' ? (
                    <a href={project.image} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors">
                      <ExternalLink className="w-4 h-4" />
                      View Design Image
                    </a>
                  ) : (
                    <>
                      {project.inProgress ? (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-yellow-500/80 cursor-default" title="Still working on it!">
                          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                          Still working on it
                        </span>
                      ) : (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors">
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                      <a href={project.githubUrl} className="flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors">
                        <Code className="w-4 h-4" />
                        GitHub
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>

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
