import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Mr. Launde',
    role: 'CEO, Laundry Shop',
    avatar: 'https://i.pravatar.cc/150?img=11',
    rating: 5,
    text: 'Abdubasit is an exceptional developer. He understands requirements quickly and delivers high-quality solutions.',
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
        <h3 className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-2">TESTIMONIALS</h3>
        <h2 className="text-4xl sm:text-5xl font-bold text-white">
          What people say <span className="text-purple-500">about me</span>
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
            className="p-8 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md relative overflow-hidden group hover:border-blue-500/30 transition-colors flex flex-col justify-between"
          >
            {/* Background Quote Icon */}
            <Quote className="absolute right-6 bottom-6 w-16 h-16 text-white/5 rotate-180" />

            <div>
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-300 text-sm leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>
            </div>

            {/* Author */}
            <div className="flex items-center gap-4 relative z-10">
              <img 
                src={testimonial.avatar} 
                alt={testimonial.name} 
                className="w-12 h-12 rounded-full object-cover border-2 border-white/10"
              />
              <div>
                <h4 className="text-white font-semibold text-sm">{testimonial.name}</h4>
                <p className="text-slate-400 text-xs">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination dots (static representation) */}
      <div className="flex justify-center items-center gap-2 mt-10">
        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
        <div className="w-2 h-2 rounded-full bg-slate-700"></div>
        <div className="w-2 h-2 rounded-full bg-slate-700"></div>
      </div>
    </section>
  );
}
