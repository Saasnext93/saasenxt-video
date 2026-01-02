
import React, { useState, useRef, useEffect } from 'react';

const Process: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <section id="process" className="py-24 px-6 md:px-12 bg-zinc-950 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <h2 className="font-heading font-black text-4xl md:text-6xl uppercase tracking-tighter mb-6">
              The Art of <br /> <span className="text-red-600 underline decoration-2">Correction</span>
            </h2>
            <p className="text-white/60 mb-8 leading-relaxed text-sm md:text-base">
              Great video editing isn't just about cutting clips—it's about manipulating light and color to evoke specific emotions. Our grading process brings flat footage to life, adding depth, atmosphere, and cinematic texture to every frame.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Dynamic Color Grading", desc: "Setting the psychological tone through precise palette management." },
                { title: "VFX & Compositing", desc: "Seamlessly blending real footage with high-end digital elements." },
                { title: "Sound Design", desc: "Crafting a multi-layered auditory experience to complement the visuals." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-red-600 transition-colors">
                    <span className="text-xs font-black">0{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-sm mb-1">{item.title}</h4>
                    <p className="text-white/40 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div 
              ref={containerRef}
              className="relative h-[400px] md:h-[500px] w-full overflow-hidden cursor-ew-resize group select-none"
              onMouseMove={handleMove}
              onTouchMove={handleMove}
            >
              {/* After (Graded) */}
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1600" 
                  alt="Graded"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Before (Raw) */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=10&w=1600&blur=2" 
                  alt="Raw"
                  className="w-full h-full object-cover grayscale brightness-125 opacity-70"
                  style={{ width: `${100 / (sliderPos / 100)}%` }}
                />
              </div>

              {/* Slider Handle */}
              <div 
                className="absolute top-0 bottom-0 w-[2px] bg-red-600 z-10 pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-red-600 flex items-center justify-center rounded-full shadow-lg">
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-white rounded-full" />
                    <div className="w-1 h-1 bg-white rounded-full" />
                  </div>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-6 left-6 z-20 px-3 py-1 bg-black/50 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.2em] border border-white/10">RAW</div>
              <div className="absolute top-6 right-6 z-20 px-3 py-1 bg-red-600 text-[10px] font-bold uppercase tracking-[0.2em]">GRADED</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
