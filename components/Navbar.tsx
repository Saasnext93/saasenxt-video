
import React from 'react';
import { Play, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-8 transition-all duration-300">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm group-hover:bg-red-600 transition-colors duration-300">
          <Play size={16} fill="currentColor" className="text-black group-hover:text-white" />
        </div>
        <span className="font-heading font-black text-xl tracking-tighter uppercase">CineEdit</span>
      </div>
      
      <div className="hidden md:flex items-center gap-10">
        {['Showcase', 'Process', 'Services', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors relative group"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
        <button className="bg-white text-black px-6 py-2 text-xs font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300">
          Let's Edit
        </button>
      </div>

      <div className="md:hidden">
        <Menu className="text-white w-8 h-8 cursor-pointer" />
      </div>
    </nav>
  );
};

export default Navbar;
