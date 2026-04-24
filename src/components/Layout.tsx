import { motion } from "motion/react";
import { Menu, Search, Bell, User, Share2, Users, Rss, ArrowRight } from "lucide-react";
import { IMAGES } from "../constants";

export const Navbar = ({ view, setView }: { view: string, setView: (v: string) => void }) => {
  if (view === 'forum') {
    return (
      <header className="bg-black/90 backdrop-blur-xl fixed top-0 w-full z-50 shadow-[0_10px_30px_rgba(151,36,36,0.1)]">
        <div className="flex justify-between items-center px-8 h-20 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-12">
            <span 
              onClick={() => setView('home')}
              className="text-3xl font-black text-red-600 italic tracking-tighter font-headline uppercase cursor-pointer"
            >
              YOUNG BLOOD
            </span>
            <nav className="hidden md:flex gap-8 font-headline tracking-tighter uppercase text-sm font-bold">
              <button 
                onClick={() => setView('forum')}
                className={`${view === 'forum' ? 'text-white border-b-2 border-red-700 pb-1' : 'text-zinc-500 hover:text-red-500'}`}
              >
                FORUM
              </button>
              <button className="text-zinc-500 hover:text-red-500 transition-colors">THE LAB</button>
              <button className="text-zinc-500 hover:text-red-500 transition-colors">THE PIT</button>
              <button className="text-zinc-500 hover:text-red-500 transition-colors">GEAR</button>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
              <input 
                className="bg-surface-container-highest border-none focus:ring-2 focus:ring-primary-dim text-xs font-label tracking-widest pl-10 pr-4 py-2 w-64 uppercase text-white outline-none" 
                placeholder="SEARCH ARCHIVES..." 
                type="text"
              />
            </div>
            <button className="text-zinc-400 hover:text-primary-dim transition-all"><Bell className="w-5 h-5" /></button>
            <button className="text-zinc-400 hover:text-primary-dim transition-all"><User className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="bg-gradient-to-b from-red-900/20 to-transparent h-px w-full"></div>
      </header>
    );
  }

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 w-full z-50 bg-neutral-900/60 backdrop-blur-xl flex justify-between items-center px-6 py-4 shadow-[0_4px_30px_rgba(255,0,0,0.1)]"
    >
      <div 
        onClick={() => setView('home')}
        className="text-2xl font-black tracking-tighter text-white italic font-headline cursor-pointer"
      >
        YOUNG BLOOD
      </div>
      <div className="hidden md:flex items-center gap-8 font-headline uppercase tracking-tighter font-bold text-sm">
        <button 
          onClick={() => setView('home')}
          className={`${view === 'home' ? 'text-red-500 border-b-2 border-red-600 pb-1' : 'text-neutral-400 hover:text-white'}`}
        >
          STORY
        </button>
        <button 
          onClick={() => setView('product')}
          className={`${view === 'product' ? 'text-red-500 border-b-2 border-red-600 pb-1' : 'text-neutral-400 hover:text-white'}`}
        >
          PRODUCTS
        </button>
        <button 
          onClick={() => setView('forum')}
          className="text-neutral-400 hover:text-white transition-colors"
        >
          COMMUNITY
        </button>
        <button className="text-neutral-400 hover:text-white transition-colors">SHOP</button>
      </div>
      <button className="bg-primary-dim hover:bg-red-600 text-white font-headline font-black uppercase tracking-widest text-[10px] px-6 py-3 transition-all duration-200 active:opacity-80 scale-95 hover:scale-100 shadow-[0_0_20px_rgba(234,7,3,0.3)]">
        JOIN THE MOVEMENT
      </button>
    </motion.nav>
  );
};

export const Footer = ({ view }: { view: string }) => {
  const isForum = view === 'forum';

  return (
    <footer className={`bg-black w-full py-16 px-8 flex flex-col items-center text-center ${isForum ? 'border-t border-zinc-900' : ''}`}>
      <div className="text-4xl font-black text-white mb-8 block font-headline italic tracking-tighter uppercase">
        YOUNG BLOOD
      </div>
      <div className="flex flex-wrap justify-center gap-12 mb-12">
        <a className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-red-500 transition-colors" href="#">PRIVACY</a>
        <a className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-red-500 transition-colors" href="#">TERMS</a>
        <a className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-red-500 transition-colors" href="#">WHOLESALE</a>
        <a className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-red-500 transition-colors" href="#">CONTACT</a>
      </div>
      {!isForum && (
        <div className="flex gap-6 mb-12">
          <a className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-primary-dim hover:border-primary-dim transition-all group" href="#">
            <Share2 className="w-5 h-5 text-white" />
          </a>
          <a className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-primary-dim hover:border-primary-dim transition-all group" href="#">
            <Users className="w-5 h-5 text-white" />
          </a>
          <a className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-primary-dim hover:border-primary-dim transition-all group" href="#">
            <Rss className="w-5 h-5 text-white" />
          </a>
        </div>
      )}
      <p className="font-label text-[10px] tracking-widest uppercase text-neutral-500">
        ©2024 YOUNG BLOOD ENERGY. NO MERCY.
      </p>
    </footer>
  );
};
