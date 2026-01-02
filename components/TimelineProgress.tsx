
import React, { useEffect, useState } from 'react';

const TimelineProgress: React.FC = () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement, 
            b = document.body,
            st = 'scrollTop',
            sh = 'scrollHeight';
      const percent = (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
      setScroll(percent);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[100] bg-white/5">
      <div 
        className="h-full bg-red-600 transition-all duration-100 ease-out relative"
        style={{ width: `${scroll}%` }}
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.8)]" />
      </div>
      
      {/* Timecode labels (purely decorative) */}
      <div className="absolute top-2 left-6 flex gap-4 text-[7px] font-black uppercase tracking-widest text-white/20">
        <span>00:00:00:00</span>
        <span>REC</span>
      </div>
    </div>
  );
};

export default TimelineProgress;
