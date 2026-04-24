import { motion } from "motion/react";
import { Bolt, Flashlight, Droplet, Star } from "lucide-react";
import { IMAGES } from "../constants";

export const ProductPage = () => {
  return (
    <div className="flex flex-col w-full bg-surface">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-8 md:px-20 pt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="z-10 order-2 md:order-1"
          >
            <h1 className="text-7xl md:text-9xl font-headline font-black italic leading-[0.9] tracking-tighter text-[#972424] mb-4 uppercase">
              YOUNG BLOOD CLASSIC
            </h1>
            <p className="text-xl md:text-2xl font-headline font-bold tracking-[0.2em] text-on-surface-variant mb-12 uppercase">
              VISCERAL POWER. ZERO MERCY.
            </p>
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary-dim text-white px-12 py-5 font-headline font-black text-2xl shadow-[0_0_40px_0_rgba(151,36,36,0.25)]"
              >
                ADD TO CART
              </motion.button>
              <div className="flex flex-col font-label text-sm text-on-surface-variant opacity-60">
                <span>NET VOL. 500ML</span>
                <span>STIMULANT GRADE: ELITE</span>
              </div>
            </div>
          </motion.div>

          <div className="relative flex justify-center order-1 md:order-2">
            <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent blur-[120px] rounded-full"></div>
            <motion.img 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={IMAGES.PRODUCT_DETAIL_CAN}
              alt="Energy drink can" 
              className="h-[614px] md:h-[819px] w-auto object-contain relative z-10 filter brightness-90 drop-shadow-[0_20px_50px_rgba(151,36,36,0.3)]" 
            />
          </div>
        </div>
      </section>

      {/* Product Story */}
      <section className="py-32 px-8 md:px-20 bg-surface-container-low">
        <div className="max-w-4xl">
          <span className="font-label text-primary-dim font-bold tracking-widest mb-6 block uppercase">THE ORIGIN</span>
          <h2 className="text-5xl md:text-7xl font-headline font-bold mb-8 tracking-tighter uppercase">ADRENALINE IN A CAN.</h2>
          <p className="text-2xl md:text-3xl font-body text-on-surface-variant leading-relaxed">
            Designed for the night-grind. YOUNG BLOOD isn't just fuel; it's a structural realignment for those who refuse the standard 24-hour cycle. We stripped the fluff and kept the surge. No crash. No compromise. Just pure, visceral velocity.
          </p>
        </div>
      </section>

      {/* The Formula */}
      <section className="py-32 px-8 md:px-20 bg-surface-container-lowest">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter">THE FORMULA</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FormulaCard 
            Icon={Bolt} 
            title="Shilajit" 
            desc="Primal mineral energy harvested from the depths. Brutal mitochondrial optimization for endless cellular endurance." 
          />
          <FormulaCard 
            Icon={Flashlight} 
            title="Caffeine" 
            desc="Pure anhydrous focus. A calculated 250mg dose to bridge the gap between human limitation and synthetic potential." 
          />
          <FormulaCard 
            Icon={Droplet} 
            title="Electrolytes" 
            desc="Maximum conductivity. Magnesium and Sodium salts balanced for hyper-speed neural transmission." 
          />
        </div>
      </section>

      {/* Nutritional Data */}
      <section className="py-32 px-8 md:px-20 bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-headline font-black mb-12 tracking-tighter uppercase">TACTICAL READOUT</h2>
            <div className="border border-white/10 divide-y divide-white/10 font-label">
              <DataRow label="ENERGY CONTENT" value="0 CALORIES" highlight />
              <DataRow label="Taurine" value="1200 MG" />
              <DataRow label="B6 / B12 Complex" value="300% DV" />
              <DataRow label="Sugar Total" value="0.0 G" highlight />
              <DataRow label="L-Theanine" value="150 MG" />
            </div>
          </div>

          <div className="glass-hud p-12 border border-primary-dim/20 relative">
            <div className="absolute -top-4 -right-4 bg-primary-dim text-white px-4 py-2 font-headline font-black">ACTIVE STATUS</div>
            <div className="space-y-8">
              <StatusItem num="01" title="Immediate Onset" desc="Bio-availability peaks within 12 minutes of ingestion." />
              <StatusItem num="02" title="Mental Clarity" desc="Alpha-wave stabilization through synthetic L-Theanine." />
            </div>
          </div>
        </div>
      </section>

      {/* The Verdict */}
      <section className="py-32 px-8 md:px-20 bg-surface-container-low overflow-hidden">
        <h2 className="text-6xl md:text-8xl font-headline font-black uppercase tracking-tighter mb-20 text-center">THE VERDICT</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
          <ReviewCard 
            quote="SLEEP IS AN OPTION. I PREFER THE CODE." 
            author="THE CODER" 
            sub="Verified Subject // Lvl 99" 
          />
          <ReviewCard 
            quote="LIMITS ARE FOR PEOPLE WHO DON'T BLEED RED." 
            author="THE FIGHTER" 
            sub="Verified Subject // Middleweight" 
          />
          <ReviewCard 
            quote="THE ONLY THING MORE AGGRESSIVE THAN MY ART." 
            author="THE CREATOR" 
            sub="Verified Subject // Motion Lead" 
          />
        </div>
      </section>
    </div>
  );
};

const FormulaCard = ({ Icon, title, desc }: { Icon: any, title: string, desc: string }) => (
  <div className="bg-surface-container-high p-10 flex flex-col items-start gap-6 relative group overflow-hidden">
    <div className="absolute top-0 left-0 w-1 h-full bg-primary-dim transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
    <Icon className="w-12 h-12 text-primary-dim" />
    <h3 className="text-2xl font-headline font-bold uppercase">{title}</h3>
    <p className="font-body text-on-surface-variant leading-relaxed">
      {desc}
    </p>
  </div>
);

const DataRow = ({ label, value, highlight }: { label: string, value: string, highlight?: boolean }) => (
  <div className={`flex justify-between p-6 ${highlight ? 'bg-white/5' : ''}`}>
    <span className={`uppercase ${highlight ? 'font-bold text-on-surface-variant' : 'text-zinc-500'}`}>{label}</span>
    <span className={`font-black ${highlight ? 'text-primary-dim' : 'text-zinc-300'}`}>{value}</span>
  </div>
);

const StatusItem = ({ num, title, desc }: { num: string, title: string, desc: string }) => (
  <div className="flex items-center gap-6">
    <span className="text-6xl font-headline font-black text-primary-dim italic tracking-tighter">{num}</span>
    <div>
      <p className="font-headline font-bold uppercase text-white">{title}</p>
      <p className="text-on-surface-variant text-sm">{desc}</p>
    </div>
  </div>
);

const ReviewCard = ({ quote, author, sub }: { quote: string, author: string, sub: string }) => (
  <div className="bg-surface p-12 space-y-6">
    <div className="flex text-primary-dim gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-current" />
      ))}
    </div>
    <p className="text-2xl font-headline font-bold italic">"{quote}"</p>
    <div>
      <p className="font-label text-primary-dim font-bold tracking-widest uppercase">{author}</p>
      <p className="text-xs text-zinc-600 uppercase tracking-tighter">{sub}</p>
    </div>
  </div>
);
