import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import logoImg from './WhatsApp Image 2026-06-28 at 9.19.56 PM.jpeg';

const NAV_LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Blog', id: 'blog' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 150;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-emerald-500/20 py-3 shadow-[0_4px_25px_rgba(0,0,0,0.06)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {/* Logo image with glow ring */}
          <div className="relative flex-shrink-0">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-emerald-400/20 blur-md group-hover:bg-emerald-400/40 transition-all duration-500 scale-110" />
            {/* Gradient border ring */}
            <div className="relative w-12 h-12 rounded-full p-[2px] bg-gradient-to-br from-emerald-400 via-teal-300 to-emerald-600 shadow-[0_0_18px_rgba(16,185,129,0.45)] group-hover:shadow-[0_0_28px_rgba(16,185,129,0.7)] transition-all duration-300">
              <div className="w-full h-full rounded-full overflow-hidden border-[1.5px] border-white/60 bg-white">
                <img src={logoImg} alt="Abdul Basit Logo" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            </div>
          </div>
          {/* Brand name */}
          <div className="flex flex-col leading-none">
            <span className="text-base font-mono font-extrabold tracking-tight bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent group-hover:from-emerald-600 group-hover:to-emerald-500 transition-all duration-300">
              Abdul Basit
            </span>
            <span className="text-[10px] font-mono text-slate-400 tracking-[0.18em] uppercase group-hover:text-emerald-500 transition-colors duration-300">
              &lt;Dev /&gt;
            </span>
          </div>
        </div>

        {/* Desktop Links inside capsule container */}
        <div className="hidden md:flex items-center gap-1 bg-white/80 border border-emerald-500/20 px-4 py-1.5 rounded-full shadow-sm backdrop-blur-md">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-4 py-1 text-xs font-sans font-medium rounded-full transition-all duration-300 cursor-pointer ${
                activeSection === link.id
                  ? 'text-emerald-800 bg-emerald-100 border border-emerald-300 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2 text-xs font-mono font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-300 cursor-pointer flex items-center gap-1.5"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-emerald-700 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-[270px] bg-white/95 border-l border-emerald-500/20 p-6 z-50 transform transition-transform duration-500 md:hidden backdrop-blur-xl shadow-2xl ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end mb-8">
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-700 hover:text-emerald-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col gap-2 mb-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-3 text-sm font-sans font-medium rounded-lg transition-all duration-300 ${
                activeSection === link.id
                  ? 'text-emerald-800 bg-emerald-100 border-l-4 border-emerald-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        <button
          onClick={() => handleNavClick('contact')}
          className="w-full py-3 text-center text-xs font-mono font-bold text-slate-950 bg-emerald-400 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)]"
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
}
