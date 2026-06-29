import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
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
          ? 'bg-[#060814]/90 backdrop-blur-md border-b border-white/5 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo matching the reference image */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img src={logoImg} alt="Trinity Pixel Hub" className="w-9 h-9 object-cover rounded-md group-hover:scale-110 transition-transform duration-300" />
          <span className="text-xl font-bold tracking-tight text-white">
            Abdubasit<span className="text-blue-400">.</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeSection === link.id
                  ? 'text-blue-400 border-b-2 border-blue-400 pb-1'
                  : 'text-slate-300 hover:text-white pb-1'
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
            className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-[260px] bg-[#060814]/95 border-l border-white/10 p-6 z-50 transform transition-transform duration-500 md:hidden backdrop-blur-lg ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end mb-8">
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-300">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col gap-4 mb-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-3 text-base font-semibold rounded-lg transition-all duration-300 ${
                activeSection === link.id
                  ? 'text-white bg-blue-500/20 border-l-4 border-blue-500'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        <button
          onClick={() => handleNavClick('contact')}
          className="w-full py-3 text-center text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg"
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
}
