import { motion } from "motion/react";
import { Bolt, Eye, Droplet } from "lucide-react";
import { IMAGES } from "../constants";

export const LandingPage = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center liquid-bg pt-20">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-dim blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-900/50 blur-[120px] rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-6 z-10 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col items-start gap-6 order-2 lg:order-1"
          >
            <h1 className="text-7xl md:text-9xl font-headline font-black tracking-tighter leading-[0.85] italic glow-text uppercase">
              YOUNG<br/>BLOOD
            </h1>
            <p className="text-xl md:text-2xl font-body font-light text-on-surface-variant max-w-md">
              Change the World. A surge of visceral energy forged in the darkness.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <button className="bg-primary-dim text-white font-headline font-black uppercase tracking-widest px-10 py-5 text-lg hover:bg-red-600 transition-all shadow-[0_0_30px_rgba(234,7,3,0.4)]">
                BUY NOW
              </button>
              <button className="border-2 border-white text-white font-headline font-black uppercase tracking-widest px-10 py-5 text-lg hover:bg-white hover:text-black transition-all">
                JOIN THE MOVEMENT
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 flex justify-center items-center order-1 lg:order-2 relative group"
          >
            <div className="absolute inset-0 bg-primary-dim/10 blur-[100px] group-hover:bg-primary-dim/20 transition-all duration-500"></div>
            <motion.div 
              animate={{ rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative w-72 md:w-[450px] aspect-[1/2]"
            >
              <img 
                alt="Young Blood Energy Can" 
                className="w-full h-full object-contain drop-shadow-[0_35px_60px_rgba(255,0,0,0.3)] filter brightness-110" 
                src={IMAGES.HERO_CAN} 
              />
            </motion.div>

            {/* Floating HUD Stats */}
            <div className="absolute top-10 right-0 glass-panel p-6 border-l-4 border-primary-dim">
              <p className="font-label text-[10px] tracking-[0.2em] text-on-surface-variant uppercase">Adrenaline Level</p>
              <p className="font-headline text-4xl font-black text-white italic">99.8%</p>
            </div>
            <div className="absolute bottom-20 left-0 glass-panel p-6 border-r-4 border-white">
              <p className="font-label text-[10px] tracking-[0.2em] text-on-surface-variant uppercase">Target Status</p>
              <p className="font-headline text-4xl font-black text-white italic">LOCKED</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Ingredients Section */}
      <section className="py-32 bg-surface-container-low relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center mb-24 text-center">
            <span className="font-label text-sm tracking-[0.5em] text-primary-dim uppercase mb-4">The Formula</span>
            <h2 className="text-5xl md:text-7xl font-headline font-black tracking-tighter uppercase">Visceral Power</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-0 border border-white/5">
            <IngredientCard 
              num="01" 
              title="Shilajit" 
              desc="Raw power from the earth's core. 85+ minerals to fuel your primal drive and boost testosterone naturally." 
              label="Raw Power"
              Icon={Bolt}
            />
            <IngredientCard 
              num="02" 
              title="Caffeine" 
              desc="Precision focus. 200mg of ultra-refined anhydrous caffeine to keep your sight locked on the objective." 
              label="Focus"
              Icon={Eye}
            />
            <IngredientCard 
              num="03" 
              title="Electrolytes" 
              desc="Infinite endurance. A marine-sourced mineral complex to prevent fatigue during long-range operations." 
              label="Endurance"
              Icon={Droplet}
            />
          </div>
        </div>
      </section>

      {/* Bento Grid Showcase */}
      <section className="py-32 bg-surface">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-4 grid-rows-2 gap-4 h-[800px]">
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="lg:col-span-2 row-span-2 relative group overflow-hidden bg-black"
            >
              <img 
                alt="Cyberpunk Aesthetic" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" 
                src={IMAGES.BENTO_CYBERPUNK} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-0 p-12">
                <h4 className="text-6xl font-headline font-black tracking-tighter uppercase italic mb-4">THE CORE</h4>
                <p className="text-on-surface-variant max-w-sm">Born in the underground. Tested in the streets. Optimized for the modern renegade.</p>
              </div>
            </motion.div>

            <div className="lg:col-span-2 bg-primary-dim p-12 flex flex-col justify-end relative">
              <div className="absolute top-8 right-8 opacity-20 transform -rotate-12">
                <Bolt className="w-32 h-32" />
              </div>
              <h4 className="text-4xl font-headline font-black uppercase text-white mb-2">NO LIMITS</h4>
              <p className="text-black/80 max-w-xs font-medium uppercase font-headline">Zero sugar. Zero crashes. Absolute dominance.</p>
            </div>

            <div className="bg-surface-container-high p-8 flex flex-col items-center justify-center text-center border-t-4 border-primary-dim">
              <span className="font-headline text-5xl font-black italic">500ML</span>
              <span className="font-label text-[10px] tracking-[0.3em] uppercase mt-2 text-zinc-500">Volume Of Power</span>
            </div>

            <div className="bg-surface-container-highest p-8 flex flex-col items-center justify-center text-center group">
              <Eye className="w-12 h-12 text-primary-dim group-hover:scale-125 transition-transform" />
              <span className="font-label text-[10px] tracking-[0.3em] uppercase mt-4 text-zinc-500">Global Reach</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const IngredientCard = ({ num, title, desc, label, Icon }: { num: string, title: string, desc: string, label: string, Icon: any }) => (
  <motion.div 
    whileHover={{ backgroundColor: "rgba(38, 38, 38, 1)" }}
    className="group relative p-12 bg-surface-container-high border-r border-white/5 transition-all duration-500 cursor-pointer overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 group-hover:text-primary-dim transition-all duration-500">
      <Icon className="w-24 h-24" />
    </div>
    <span className="font-headline text-primary-dim font-black text-2xl italic tracking-tighter">{num}</span>
    <h3 className="text-4xl font-headline font-black mt-8 mb-4 uppercase group-hover:text-red-500 transition-colors">{title}</h3>
    <p className="font-body text-on-surface-variant leading-relaxed">{desc}</p>
    <div className="mt-8 flex items-center gap-2 text-white font-label font-bold text-xs tracking-widest uppercase">
      <span>{label}</span>
      <div className="h-[1px] w-12 bg-primary-dim"></div>
    </div>
  </motion.div>
);
