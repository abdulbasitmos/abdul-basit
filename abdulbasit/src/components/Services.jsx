

import { Layout, Cpu, Smartphone, Palette, Globe, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const SERVICES = [
  {
    title: 'Frontend Development',
    description: 'Structuring clean semantic layout structures, ensuring component reusability, modular style encapsulation, and optimized data flows.',
    icon: Layout
  },
  {
    title: 'React / Next.js Development',
    description: 'Configuring serverside render pipelines, dynamic chunk prefetching, context state stores, and robust custom hook structures.',
    icon: Cpu
  },
  {
    title: 'Responsive Architectures',
    description: 'Providing seamless adaptability across mobile phone aspect ratios, large viewport monitors, and desktop devices.',
    icon: Globe
  },
  {
    title: 'Graphic Design',
    description: 'Designing user-journey patterns, visual layout structures, micro-interactions, dynamic state loops, and brand assets.',
    icon: Palette
  },
  {
    title: 'API Integrations',
    description: 'Connecting backend controllers, handling restful payloads, graphql queries, polling, token authorization headers, and cache state syncing.',
    icon: Smartphone
  },
  {
    title: 'Speed & SEO Optimization',
    description: 'Conducting web vitals audits, image compression schemes, render-blocking scripts elimination, and structured schema tags.',
    icon: Zap
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="px-4 py-1 rounded-full border border-emerald-600/30 bg-emerald-100 text-emerald-800 font-mono text-xs font-semibold tracking-widest uppercase mb-4 shadow-sm">
            // SERVICES
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-outfit">
            How I Can <span className="text-emerald-700">Help You</span>
          </h2>
          <div className="w-12 h-[3px] bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mt-4" />
        </div>

        {/* Services Grid with staggered entry and hover animations */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-8 rounded-2xl bg-white border border-emerald-500/20 hover:border-emerald-500/50 transition-all duration-500 flex flex-col items-start text-left h-[260px] overflow-hidden cursor-pointer shadow-md hover:shadow-xl"
              >
                {/* Glowing blob indicator */}
                <div className="absolute -top-10 -left-10 w-24 h-24 bg-emerald-500/10 group-hover:bg-emerald-500/20 rounded-full blur-xl transition-all duration-500" />
                
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-emerald-50 group-hover:bg-emerald-600 text-emerald-700 group-hover:text-white flex items-center justify-center mb-6 border border-emerald-200 group-hover:border-emerald-600 transition-all duration-500 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors font-outfit">
                  {srv.title}
                </h3>
                
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                  {srv.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
