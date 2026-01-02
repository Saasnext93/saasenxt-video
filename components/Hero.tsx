
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 100, scale: 0.9 }, 
      { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: 'power4.out', delay: 0.5 }
    );
    
    tl.fromTo(subRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 1, ease: 'power2.out' },
      '-=0.8'
    );
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center px-6 md:px-20">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60 brightness-75"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-cinematic-night-shot-of-city-traffic-and-people-crossing-41584-large.mp4" type="video/mp4" />
        </video>
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl w-full text-center">
        <p ref={subRef} className="text-red-500 font-bold uppercase tracking-[0.4em] mb-4 text-xs md:text-sm">
          Motion • Emotion • Precision
        </p>
        <h1 ref={titleRef} className="font-heading font-black text-5xl md:text-9xl uppercase leading-none tracking-tighter mb-8 italic">
          Crafting <span className="text-transparent border-white border-[1px] [-webkit-text-stroke:1px_white]">Visual</span> Symphonies
        </h1>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
          <button className="w-full md:w-auto px-10 py-4 bg-white text-black font-black uppercase text-sm tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300">
            View Showreel
          </button>
          <div className="flex items-center gap-4 text-white/50 group cursor-pointer hover:text-white transition-colors duration-300">
            <div className="w-12 h-[1px] bg-white/20 group-hover:w-20 group-hover:bg-red-600 transition-all duration-300" />
            <span className="uppercase text-xs font-bold tracking-[0.2em]">Our Story</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
        <span className="uppercase text-[8px] font-black tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-white" />
      </div>
    </section>
  );
};

export default Hero;
