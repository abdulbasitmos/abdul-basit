import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Mr. Launde',
    role: 'CEO, Laundry Shop',
    avatar: 'https://i.pravatar.cc/150?img=11',
    rating: 5,
    text: 'Abdulbasit is an exceptional developer. He understands requirements quickly and delivers high-quality solutions.',
  },
  {
    name: 'Javeria Khan',
    role: 'Graphic Designer',
    avatar: 'https://i.pravatar.cc/150?img=5',
    rating: 5,
    text: 'Highly skilled in React and Firebase. Great communication and always delivers on time.',
  },
  {
    name: 'Fahad Al Amin',
    role: 'CTO, TechFlow',
    avatar: 'https://i.pravatar.cc/150?img=12',
    rating: 5,
    text: 'One of the best developers I\'ve worked with. Very professional and dedicated.',
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h3 className="text-xs font-mono font-semibold tracking-widest text-emerald-400 uppercase mb-2">// TESTIMONIALS</h3>
        <h2 className="text-4xl sm:text-5xl font-bold text-white font-outfit">
          What people say <span className="text-emerald-400">about me</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="p-8 rounded-2xl border border-white/10 bg-[#080c0e]/80 backdrop-blur-md relative overflow-hidden group hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
          >
            {/* Background Quote Icon */}
            <Quote className="absolute right-6 bottom-6 w-16 h-16 text-emerald-500/5 rotate-180" />

            <div>
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 italic font-sans">
                "{testimonial.text}"
              </p>
            </div>

            {/* Author */}
            <div className="flex items-center gap-4 relative z-10">
              <img 
                src={testimonial.avatar} 
                alt={testimonial.name} 
                className="w-11 h-11 rounded-full object-cover border border-emerald-500/30"
              />
              <div>
                <h4 className="text-white font-semibold text-sm font-outfit">{testimonial.name}</h4>
                <p className="text-slate-400 text-xs font-mono">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center items-center gap-2 mt-10">
        <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
        <div className="w-2 h-2 rounded-full bg-slate-800"></div>
        <div className="w-2 h-2 rounded-full bg-slate-800"></div>
      </div>
    </section>
  );
}
