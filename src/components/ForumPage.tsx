import { motion } from "motion/react";
import { Bolt, Beaker, Sword, Trophy, MessageSquare, ThumbsUp, Share2, Bell, User } from "lucide-react";
import { IMAGES } from "../constants";

export const ForumPage = () => {
  return (
    <div className="flex pt-20 min-h-screen bg-surface">
      {/* SideNavBar */}
      <aside className="hidden lg:flex flex-col py-8 px-4 h-[calc(100vh-5rem)] w-64 border-r border-zinc-900 fixed left-0 bg-[#0e0e0e] z-40 overflow-y-auto">
        <div className="mb-10 px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-surface-container-high border border-red-900/30 overflow-hidden">
              <img 
                className="w-full h-full object-cover grayscale contrast-125" 
                src={IMAGES.OPERATIVE_01} 
                alt="Operative Profile"
              />
            </div>
            <div>
              <p className="font-headline font-bold uppercase text-sm text-white">OPERATIVE_01</p>
              <p className="font-label text-[10px] text-red-600 tracking-tighter font-bold uppercase">RANK: BLOODLUST</p>
            </div>
          </div>
          <button className="w-full py-3 bg-red-600 text-white font-headline font-black uppercase text-xs tracking-widest hover:bg-red-700 transition-colors active:scale-95 duration-150">
            START NEW THREAD
          </button>
        </div>
        
        <nav className="flex flex-col gap-1">
          <SidebarLink icon={MessageSquare} label="Home Feed" active />
          <SidebarLink icon={Bolt} label="The Grind" />
          <SidebarLink icon={Beaker} label="The Lab" />
          <SidebarLink icon={Sword} label="The Pit" />
          <SidebarLink icon={Trophy} label="Leaderboard" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-0 lg:ml-64 p-8 xl:p-12 max-w-[1600px]">
        {/* Featured Discussion */}
        <section className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-4 h-[500px]">
          <div className="md:col-span-2 relative overflow-hidden group bg-surface-container-low">
            <img 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 transition-transform duration-700" 
              src={IMAGES.FORUM_HERO}
              alt="Forum Hero"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-10 max-w-2xl">
              <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest mb-4 inline-block">HOT THREAD</span>
              <h2 className="text-5xl lg:text-6xl font-black font-headline leading-none tracking-tighter uppercase mb-4 text-white">THE 4AM PROTOCOL: BIOHACKING SLEEP FOR RAW POWER</h2>
              <div className="flex items-center gap-4 text-xs font-label font-bold text-zinc-400">
                <span>BY OPERATIVE_X</span>
                <span className="w-1 h-1 bg-red-600"></span>
                <span>428 REPLIES</span>
              </div>
            </div>
          </div>
          <div className="hidden md:flex flex-col gap-4">
            <FeaturedSmallCard img={IMAGES.GAMING_SETUP} title="THE PIT: SEASON 4 META BREAKDOWN" />
            <FeaturedSmallCard img={IMAGES.LAB_REPORT} title="LAB REPORT: CAFFEINE VS. NOOTROPICS" />
          </div>
        </section>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
          {/* Left Column: Feed */}
          <div className="xl:col-span-8">
            <h4 className="font-headline text-xs font-black tracking-[0.3em] uppercase text-red-600 mb-8 flex items-center gap-4">
              SECTORS <span className="h-px flex-1 bg-zinc-900"></span>
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
              <SectorCard icon={Bolt} label="THE GRIND" count="12.4K POSTS" active />
              <SectorCard icon={Beaker} label="THE LAB" count="8.2K POSTS" />
              <SectorCard icon={Sword} label="THE PIT" count="24.1K POSTS" />
            </div>

            <h4 className="font-headline text-xs font-black tracking-[0.3em] uppercase text-red-600 flex items-center gap-4 mb-8">
              LATEST INTEL <span className="h-px flex-1 bg-zinc-900"></span>
            </h4>

            <div className="space-y-4">
              <PostCard 
                img={IMAGES.OPERATIVE_42} 
                title="BEST PRE-WORKOUT STACK FOR SUSTAINED PEAK FLOW?" 
                author="OPERATIVE_42" 
                info="2 HOURS AGO • THE LAB" 
                likes="1.2K" 
                comments="84" 
              />
              <PostCard 
                img={IMAGES.VANGUARD_ZERO} 
                title="ESPORTS TRAINING: REDUCING LATENCY IN HUMAN RESPONSE TIME" 
                author="VANGUARD_ZERO" 
                info="5 HOURS AGO • THE PIT" 
                likes="856" 
                comments="31" 
              />
              <PostCard 
                img={IMAGES.EYES_CLOSEUP} 
                title="STRENGTH WITHOUT BULK: THE LEAN MASS PROTOCOL" 
                author="OPERATIVE_77" 
                info="12 HOURS AGO • THE GRIND" 
                likes="3.4K" 
                comments="152" 
              />
            </div>

            <button className="w-full py-6 mt-8 bg-zinc-900 border border-zinc-800 text-zinc-400 font-headline font-black uppercase text-xs tracking-[0.5em] hover:bg-zinc-800 transition-all active:scale-95 duration-150">
              LOAD MORE INTEL
            </button>
          </div>

          {/* Right Column: Sidebar */}
          <div className="xl:col-span-4">
            <div className="bg-surface-container-low p-8 border border-zinc-900">
              <h4 className="font-headline text-lg font-black tracking-tight uppercase text-white mb-8 border-b-2 border-red-700 pb-4 inline-block">TOP OPERATIVES</h4>
              <div className="space-y-6">
                <LeaderRow rank="01" name="VANGUARD_ZERO" pts="48.2K" status="RANK: BLOODLUST" highlight />
                <LeaderRow rank="02" name="OPERATIVE_X" pts="41.7K" status="RANK: PREDATOR" />
                <LeaderRow rank="03" name="NIGHT_STALKER" pts="39.1K" status="RANK: PREDATOR" />
                <LeaderRow rank="04" name="OPERATIVE_01" pts="35.4K" status="RANK: BLOODLUST" />
              </div>
              <button className="w-full py-4 mt-10 bg-white/5 border border-white/10 text-white font-headline font-bold uppercase text-[10px] tracking-widest hover:bg-red-900/20 hover:border-red-900/50 transition-all">VIEW FULL BOARD</button>
            </div>

            <div className="mt-8 bg-surface-container p-8 border border-zinc-900">
              <h4 className="font-headline text-xs font-black tracking-[0.2em] uppercase text-zinc-500 mb-6">INTEL FEED STATS</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-black font-headline text-white">1.2M</p>
                  <p className="text-[9px] font-bold font-label text-zinc-600 uppercase">TOTAL OPERATIVES</p>
                </div>
                <div>
                  <p className="text-2xl font-black font-headline text-white">4.8K</p>
                  <p className="text-[9px] font-bold font-label text-zinc-600 uppercase">ACTIVE NOW</p>
                </div>
              </div>
            </div>

            <div className="mt-8 relative overflow-hidden h-96 group">
              <img className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 group-hover:scale-110 transition-transform duration-1000" src={IMAGES.FORUM_RESTOCK} alt="Restock Ad" />
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <p className="font-label text-[10px] font-black uppercase text-white tracking-[0.3em] mb-2">RESTOCK ALERT</p>
                <h3 className="text-3xl font-black font-headline text-white leading-none uppercase mb-4 italic">SANGUINE XTREME: NOW LIVE</h3>
                <button className="px-6 py-3 bg-white text-black font-black font-headline text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors">REUP NOW</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const SidebarLink = ({ icon: Icon, label, active }: { icon: any, label: string, active?: boolean }) => (
  <a className={`${active ? 'bg-red-900/10 text-red-500 border-r-4 border-red-600' : 'text-zinc-600 hover:text-zinc-300 hover:bg-zinc-800/50'} flex items-center gap-4 py-3 px-4 transition-transform hover:translate-x-1 font-headline font-bold uppercase text-sm`} href="#">
    <Icon className="w-5 h-5" />
    {label}
  </a>
);

const FeaturedSmallCard = ({ img, title }: { img: string, title: string }) => (
  <div className="flex-1 relative overflow-hidden group bg-surface-container-low min-h-[140px]">
    <img className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:scale-105 transition-transform duration-700" src={img} alt="Small Featured" />
    <div className="absolute inset-0 bg-black/40"></div>
    <div className="absolute bottom-0 p-6">
      <h3 className="text-xl font-black font-headline leading-tight uppercase text-white">{title}</h3>
    </div>
  </div>
);

const SectorCard = ({ icon: Icon, label, count, active }: { icon: any, label: string, count: string, active?: boolean }) => (
  <div className={`p-8 border-l-4 ${active ? 'border-red-700 bg-surface-container-high' : 'border-zinc-800 bg-surface-container-low hover:border-red-700 hover:bg-surface-container-high'} group transition-colors cursor-pointer`}>
    <Icon className={`w-10 h-10 mb-4 group-hover:scale-110 transition-transform ${active ? 'text-red-600' : 'text-zinc-500 group-hover:text-red-600'}`} />
    <h5 className="font-headline font-bold text-xl uppercase mb-1">{label}</h5>
    <p className="text-zinc-500 text-[10px] font-label uppercase tracking-widest font-bold">{count}</p>
  </div>
);

const PostCard = ({ img, title, author, info, likes, comments }: { img: string, title: string, author: string, info: string, likes: string, comments: string }) => (
  <div className="bg-surface-container p-6 group hover:bg-surface-container-high transition-colors relative overflow-hidden cursor-pointer">
    <div className="flex gap-6 items-start">
      <div className="w-12 h-12 bg-zinc-800 border border-red-900/20 shrink-0">
        <img className="w-full h-full object-cover grayscale opacity-80" src={img} alt="Post Author" />
      </div>
      <div className="flex-1">
        <h6 className="font-headline font-bold text-lg leading-tight uppercase group-hover:text-red-600 transition-colors">{title}</h6>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-red-600 text-[10px] font-bold uppercase font-label">{author}</span>
          <span className="text-zinc-600 text-[10px] font-medium font-label">{info}</span>
        </div>
        <div className="flex gap-6 mt-6">
          <div className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
            <ThumbsUp className="w-4 h-4" />
            <span className="text-[10px] font-bold font-label">{likes}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
            <MessageSquare className="w-4 h-4" />
            <span className="text-[10px] font-bold font-label">{comments}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
            <Share2 className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const LeaderRow = ({ rank, name, pts, status, highlight }: { rank: string, name: string, pts: string, status: string, highlight?: boolean }) => (
  <div className="flex items-center justify-between group cursor-pointer">
    <div className="flex items-center gap-4">
      <span className={`font-headline italic font-black text-2xl transition-colors ${highlight ? 'text-red-700 group-hover:text-red-500' : 'text-zinc-800 group-hover:text-red-700'}`}>{rank}</span>
      <div>
        <p className="font-headline font-bold text-sm text-white uppercase">{name}</p>
        <p className={`font-label text-[9px] font-bold uppercase tracking-tighter ${highlight ? 'text-red-600' : 'text-zinc-500'}`}>{status}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-label font-bold text-xs text-white">{pts}</p>
      <p className="font-label text-[8px] text-zinc-600 uppercase">BLOOD PTS</p>
    </div>
  </div>
);
