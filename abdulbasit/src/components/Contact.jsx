import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, MapPin, Globe, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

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
          className="lg:col-span-1 p-8 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md flex flex-col justify-between"
        >
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-2">LET'S WORK TOGETHER</h3>
            <h2 className="text-3xl font-bold text-white mb-4">
              Have a project in mind?
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              I'm always open to discussing product design work or partnership opportunities.
            </p>
          </div>
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:abdulbasitmoshood6@gmail.com"
            className="inline-flex w-fit items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-[0_0_20px_rgba(37,99,235,0.3)] group"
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
          className="lg:col-span-1 p-8 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md"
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
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your Email" 
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your Message" 
              rows={5}
              className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors flex-grow resize-none"
            ></textarea>
            <button 
              type="submit"
              className="w-full flex justify-center items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-[0_0_20px_rgba(37,99,235,0.3)] cursor-pointer"
            >
              Send Message
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>

        {/* Right Column: Contact Info & Map */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-1 p-8 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md relative overflow-hidden"
        >
          <h3 className="text-sm font-semibold tracking-wider text-slate-400 uppercase mb-6">CONTACT INFO</h3>
          
          <ul className="space-y-5 relative z-10">
            <li className="flex items-center gap-3 text-sm text-slate-300">
              <Mail className="w-4 h-4 text-purple-500" />
              <a href="mailto:abdulbasitmoshood6@gmail.com" className="hover:text-purple-400 transition-colors">
                abdulbasitmoshood6@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-300">
              <Phone className="w-4 h-4 text-purple-500" />
              <a href="tel:07089593412" className="hover:text-purple-400 transition-colors">
                07089593412
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-purple-500" />
              <span>Nigeria</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-300">
              <Globe className="w-4 h-4 text-purple-500" />
              <span>moshood.dev</span>
            </li>
          </ul>

          {/* Dotted Map Background Representation */}
          <div className="absolute right-[-20%] bottom-[-10%] w-64 h-48 opacity-20 pointer-events-none" 
               style={{
                 backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                 backgroundSize: '10px 10px'
               }}
          ></div>
        </motion.div>

      </div>
      
    </section>
  );
}
