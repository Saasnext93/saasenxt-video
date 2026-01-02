
import React from 'react';
import { ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  videoUrl: string;
  thumbnail: string;
}

const projects: Project[] = [
  {
    title: "Urban Rhythms",
    category: "Commercial",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-skateboarding-at-a-skatepark-under-a-bridge-4416-large.mp4",
    thumbnail: "https://picsum.photos/seed/urban/800/600"
  },
  {
    title: "The Silent Peak",
    category: "Short Film",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-winter-forest-covered-in-snow-4475-large.mp4",
    thumbnail: "https://picsum.photos/seed/forest/800/600"
  },
  {
    title: "Neon Pulse",
    category: "Music Video",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-young-man-walking-in-the-city-at-night-25102-large.mp4",
    thumbnail: "https://picsum.photos/seed/neon/800/600"
  },
  {
    title: "Eco Future",
    category: "Documentary",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waves-of-a-mountain-lake-4375-large.mp4",
    thumbnail: "https://picsum.photos/seed/eco/800/600"
  }
];

const PortfolioItem: React.FC<{ project: Project }> = ({ project }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    videoRef.current?.play();
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
    if (videoRef.current) videoRef.current.currentTime = 0;
  };

  return (
    <div 
      className="group relative h-[60vh] overflow-hidden bg-zinc-900 border border-white/5"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"
      >
        <source src={project.videoUrl} type="video/mp4" />
      </video>
      <img 
        src={project.thumbnail} 
        alt={project.title} 
        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 z-0" 
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 z-20" />
      
      <div className="absolute bottom-0 left-0 p-8 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mb-2">{project.category}</p>
        <h3 className="font-heading font-black text-3xl uppercase tracking-tighter mb-4">{project.title}</h3>
        <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          Explore Case <ExternalLink size={14} />
        </button>
      </div>

      <div className="absolute top-8 right-8 z-30 w-10 h-10 border border-white/20 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500">
        <span className="text-[10px] font-bold">PLAY</span>
      </div>
    </div>
  );
};

const Portfolio: React.FC = () => {
  return (
    <section id="showcase" className="py-24 px-6 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h2 className="font-heading font-black text-5xl md:text-7xl uppercase tracking-tighter mb-4">
            Selected <span className="text-red-600">Reels</span>
          </h2>
          <p className="text-white/40 max-w-md text-sm leading-relaxed uppercase tracking-wide">
            A curation of high-impact visuals, precision-cut transitions, and immersive narrative structures.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-2 border border-white/10 text-xs font-bold uppercase tracking-widest hover:border-white transition-colors cursor-pointer">All</div>
          <div className="px-6 py-2 border border-white/10 text-xs font-bold uppercase tracking-widest hover:border-white transition-colors cursor-pointer">Commercial</div>
          <div className="px-6 py-2 border border-white/10 text-xs font-bold uppercase tracking-widest hover:border-white transition-colors cursor-pointer">Narrative</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, idx) => (
          <PortfolioItem key={idx} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
