
import React from 'react';
import { Mail, Instagram, Twitter, Linkedin, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-black pt-32 pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
          <div>
            <h2 className="font-heading font-black text-6xl md:text-8xl uppercase tracking-tighter leading-none mb-10">
              Ready to <br /> <span className="text-red-600">Elevate</span> <br /> Your Story?
            </h2>
            <p className="text-white/40 text-lg md:text-xl max-w-sm mb-12">
              Let's build something cinematic together. From concept to final frame.
            </p>
            <div className="flex gap-6">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all duration-300">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-end">
            <form className="space-y-8">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-red-600 transition-colors uppercase text-xs font-bold tracking-widest"
                />
              </div>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-red-600 transition-colors uppercase text-xs font-bold tracking-widest"
                />
              </div>
              <div className="relative">
                <textarea 
                  rows={4} 
                  placeholder="Tell us about the project" 
                  className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-red-600 transition-colors uppercase text-xs font-bold tracking-widest resize-none"
                />
              </div>
              <button className="flex items-center gap-4 bg-white text-black px-12 py-5 font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300 w-full md:w-auto">
                Send Inquiry <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
          <p>© 2024 CINEEDIT PRODUCTION STUDIO</p>
          <div className="flex gap-10 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
