
import React from 'react';

const services = [
  { name: 'Commercials', bg: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200' },
  { name: 'Music Videos', bg: 'https://images.unsplash.com/photo-1514525253361-bee8a4874a73?auto=format&fit=crop&q=80&w=1200' },
  { name: 'Social Media', bg: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1200' },
  { name: 'Short Films', bg: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1200' }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="bg-black relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-red-600 mb-12">Our Expertise</h2>
        <div className="flex flex-col divide-y divide-white/5 border-t border-b border-white/5">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group relative flex items-center justify-between py-12 md:py-20 cursor-pointer overflow-hidden px-4 hover:px-8 transition-all duration-500"
            >
              {/* Hover Background Image */}
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                <img src={service.bg} alt={service.name} className="w-full h-full object-cover grayscale scale-110 group-hover:scale-100 transition-transform duration-1000" />
              </div>
              
              <div className="relative z-10 flex items-center gap-6 md:gap-12">
                <span className="font-heading font-black text-white/10 text-2xl md:text-4xl group-hover:text-red-600 transition-colors">0{idx + 1}</span>
                <h3 className="font-heading font-black text-4xl md:text-8xl uppercase tracking-tighter group-hover:italic group-hover:translate-x-4 transition-all duration-500">
                  {service.name}
                </h3>
              </div>
              
              <div className="relative z-10 hidden md:block opacity-0 group-hover:opacity-100 translate-x-10 group-hover:translate-x-0 transition-all duration-500">
                <div className="w-16 h-16 border border-white flex items-center justify-center rounded-full group-hover:bg-white group-hover:text-black transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
