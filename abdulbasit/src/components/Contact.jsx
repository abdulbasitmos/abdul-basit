import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, MapPin, Globe, Send } from 'lucide-react';

export default function Contact({ theme = 'dark' }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const isLight = theme === 'light';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSend = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    const body = `Hello, my name is ${name}.%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
    window.location.href = `mailto:abdulbasitmoshood6@gmail.com?subject=Contact from ${name}&body=${body}`;
  };
  return (
    <section id="contact" className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: CTA */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`lg:col-span-1 p-8 rounded-2xl border flex flex-col justify-between shadow-md transition-all duration-300 ${
            isLight
              ? 'border-emerald-500/20 bg-white hover:border-emerald-500/50 hover:shadow-xl'
              : 'border-white/10 bg-[#080c0e]/80 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
          }`}
        >
          <div>
            <h3 className={`text-xs font-mono font-semibold tracking-widest uppercase mb-2 ${
              isLight ? 'text-emerald-700' : 'text-emerald-400'
            }`}>// LET'S WORK TOGETHER</h3>
            <h2 className={`text-3xl font-bold mb-4 font-outfit ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              Have a project in mind?
            </h2>
            <p className={`text-sm leading-relaxed mb-8 font-sans ${
              isLight ? 'text-slate-600' : 'text-slate-400'
            }`}>
              I'm always open to discussing product design work, scalable web solutions, or technical partnership opportunities.
            </p>
          </div>
          <motion.a 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="mailto:abdulbasitmoshood6@gmail.com"
            className={`inline-flex w-fit items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold transition-all group shadow-md ${
              isLight
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
                : 'bg-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]'
            }`}
          >
            Get In Touch
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>

        {/* Middle Column: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`lg:col-span-1 p-8 rounded-2xl border shadow-md transition-all duration-300 ${
            isLight
              ? 'border-emerald-500/20 bg-white hover:border-emerald-500/50 hover:shadow-xl'
              : 'border-white/10 bg-[#080c0e]/80 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
          }`}
        >
          <form onSubmit={handleSend} className="space-y-4 flex flex-col h-full">
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name" 
                className={`w-full rounded-xl px-4 py-3 text-xs font-mono outline-none border transition-colors ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-emerald-600'
                    : 'bg-[#040608] border-white/10 text-white placeholder-slate-500 focus:border-emerald-400/80'
                }`}
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your Email" 
                className={`w-full rounded-xl px-4 py-3 text-xs font-mono outline-none border transition-colors ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-emerald-600'
                    : 'bg-[#040608] border-white/10 text-white placeholder-slate-500 focus:border-emerald-400/80'
                }`}
              />
            </div>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your Message" 
              rows={5}
              className={`w-full rounded-xl px-4 py-3 text-xs font-mono outline-none border transition-colors flex-grow resize-none ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-emerald-600'
                  : 'bg-[#040608] border-white/10 text-white placeholder-slate-500 focus:border-emerald-400/80'
              }`}
            ></textarea>
            <button 
              type="submit"
              className={`w-full flex justify-center items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold transition-all shadow-md cursor-pointer ${
                isLight
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-emerald-400 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]'
              }`}
            >
              Send Message
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>

        {/* Right Column: Contact Info & Map */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className={`lg:col-span-1 p-8 rounded-2xl border relative overflow-hidden shadow-md transition-all duration-300 ${
            isLight
              ? 'border-emerald-500/20 bg-white hover:border-emerald-500/50 hover:shadow-xl'
              : 'border-white/10 bg-[#080c0e]/80 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
          }`}
        >
          <h3 className={`text-xs font-mono font-semibold tracking-widest uppercase mb-6 ${
            isLight ? 'text-emerald-700' : 'text-emerald-400'
          }`}>// CONTACT INFO</h3>
          
          <ul className="space-y-5 relative z-10 font-mono">
            <li className={`flex items-center gap-3 text-xs ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
              <Mail className={`w-4 h-4 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`} />
              <a href="mailto:abdulbasitmoshood6@gmail.com" className="hover:text-emerald-500 transition-colors">
                abdulbasitmoshood6@gmail.com
              </a>
            </li>
            <li className={`flex items-center gap-3 text-xs ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
              <Phone className={`w-4 h-4 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`} />
              <a href="tel:07089593412" className="hover:text-emerald-500 transition-colors">
                07089593412
              </a>
            </li>
            <li className={`flex items-center gap-3 text-xs ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
              <MapPin className={`w-4 h-4 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`} />
              <span>Nigeria</span>
            </li>
            <li className={`flex items-center gap-3 text-xs ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
              <Globe className={`w-4 h-4 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`} />
              <span>moshood.dev</span>
            </li>
          </ul>

          {/* Dotted Map Background Representation */}
          <div className="absolute right-[-20%] bottom-[-10%] w-64 h-48 opacity-15 pointer-events-none" 
               style={{
                 backgroundImage: 'radial-gradient(circle, #10b981 1px, transparent 1px)',
                 backgroundSize: '12px 12px'
               }}
          ></div>
        </motion.div>

      </div>
      
    </section>
  );
}
