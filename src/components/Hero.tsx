import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Gem, Archive, ArrowRight, Play, Check, X, Sparkles, Heart } from 'lucide-react';
import FloatingCard from './FloatingCard';

// Real-time import of our beautiful generated image render
import kitchenHeroImg from '../assets/images/kitchen_hero_render_1780153481913.png';

interface HeroProps {
  onExplore: () => void;
  onBook: () => void;
}

export default function Hero({ onExplore, onBook }: HeroProps) {
  // Modal tracking state for the 3 floating hotspots
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  // Styling state for interactive live preview
  const [cabinetColor, setCabinetColor] = useState<'oak' | 'walnut' | 'obsidian'>('oak');
  const [countertopStyle, setCountertopStyle] = useState<'calacatta' | 'charcoal'>('calacatta');

  // Modal information matching the 3 philosophical columns
  const modalInfo = {
    custom: {
      title: "Bespoke Custom Architectural Design",
      subtitle: "Tailored around your spatial mechanics & patterns of living",
      icon: <Compass className="w-10 h-10 text-[#8C7D68]" />,
      description: "Our core design philosophy centers on architectural anatomy. Every curve of the fluted island, width of the pathways, and height of the shelving is customized to harmonize with the home's macro geometry. We construct full dynamic spatial models of your room to ensure perfect ergonomics.",
      bullets: [
        "1-on-1 design partnership with a dedicated kitchen architect.",
        "Precision fluted cabinets in hand-selected certified solid woods.",
        "Interactive virtual 3D mockups and photorealistic spatial simulations."
      ]
    },
    materials: {
      title: "Curation of Noble & Premium Materials",
      subtitle: "Hand-selected stones, native hardwoods, and certified alloys",
      icon: <Gem className="w-10 h-10 text-[#8C7D68]" />,
      description: "Tzenix kitchen surfaces are sourced directly from premier quarry fronts in Northern Italy and sustainable boutique mills. We handle each slab individually, selecting marble patterns with captivating artistic movements, treating hardwoods with plant-based natural oils.",
      bullets: [
        "Calacatta & Carrara book-matched stone surfaces structurally integrated.",
        "Solid European oak and dark hickory dried to ideal internal moisture levels.",
        "Corrosion-safe brass hardware hand-patinated to our proprietary bronze tones."
      ]
    },
    storage: {
      title: "Smart Interlock Storage & Organisation",
      subtitle: "Concealed mechanisms, whisper quiet drawer runners, custom cells",
      icon: <Archive className="w-10 h-10 text-[#8C7D68]" />,
      description: "A luxury kitchen performs under pressure. Every drawer glides gracefully on German soft-close hydraulic dampers. We craft tailor-made storage inserts with specific cell architectures for culinary sets, glassware spacing, and hidden pantry vaults.",
      bullets: [
        "Precision magnetic-assisted drawer alignments for zero vertical friction.",
        "Bespoke solid walnut drawer dividers calibrated to your primary utensils.",
        "Pneumatic cabinet lifters that float upwards silently and lock in place."
      ]
    }
  };

  const activeModalData = activeModalId ? modalInfo[activeModalId as keyof typeof modalInfo] : null;

  return (
    <section className="relative w-full min-h-screen bg-[#FAF8F4] overflow-hidden flex flex-col justify-between">
      
      {/* 1. Behind-All Massive Watermarked Typography */}
      <motion.div 
        initial={{ opacity: 0.6, y: 0, scale: 0.98 }}
        animate={{ 
          opacity: [0.65, 0.85, 0.65], 
          y: [-12, 12, -12],
          scale: [0.98, 1.015, 0.98]
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[8%] lg:top-[12%] left-0 w-full flex justify-center items-center pointer-events-none select-none z-0"
      >
        <h1 className="text-[14vw] font-display font-medium tracking-[0.25em] text-stone-300/80 uppercase leading-none">
          KITCHEN
        </h1>
      </motion.div>

      {/* 2. Hanging Glass Pendant Lamp (Centered vertically over the kitchen island area) */}
      <div className="absolute top-0 left-[62%] -translate-x-1/2 w-[1px] h-[35%] bg-stone-300 z-15 lg:block hidden">
        {/* Sleek copper socket */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-6 bg-gradient-to-b from-[#A3927D] to-[#736453] rounded-[2px]" />
        {/* Transparent glass glowing globe */}
        <div className="absolute bottom-[-22px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/40 shadow-[0_0_25px_rgba(251,191,36,0.3)] flex items-center justify-center">
          {/* Inner warm filament orb */}
          <div className="w-3.5 h-3.5 rounded-full bg-amber-400 opacity-90 shadow-[0_0_12px_rgb(251,191,36)] animate-pulse" />
        </div>
      </div>

      {/* 3. Floating 3D Geometric Wooden Sculpture (Right Edge of the Island) */}
      <motion.div
        animate={{ 
          y: [0, -10, 0], 
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[4%] top-[45%] w-20 h-20 z-20 select-none md:block hidden opacity-65"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_10px_15px_rgba(140,125,104,0.15)]">
          <polygon points="50,10 85,35 50,55" fill="#EAE6DF" stroke="#D1C9BE" strokeWidth="0.5" />
          <polygon points="50,10 15,35 50,55" fill="#DFD8CE" stroke="#C3B6A5" strokeWidth="0.5" />
          <polygon points="15,35 50,55 25,85" fill="#D3C9B8" stroke="#B8AA96" strokeWidth="0.5" />
          <polygon points="85,35 50,55 75,85" fill="#E5DDD0" stroke="#CABCA7" strokeWidth="0.5" />
          <polygon points="50,55 25,85 50,95" fill="#C5B7A2" stroke="#AA9C86" strokeWidth="0.5" />
          <polygon points="50,55 75,85 50,95" fill="#B9AA95" stroke="#9A8B73" strokeWidth="0.5" />
        </svg>
      </motion.div>

      {/* 4. Tiny Floating Gold Spheres of Depth */}
      <div className="absolute top-[38%] left-[23%] w-4 h-4 rounded-full bg-gradient-to-br from-[#FFF] via-[#EAE6DF] to-[#B8AA96] shadow-[2px_4px_8px_rgba(115,100,85,0.15)] z-15 lg:block hidden animate-slow-float" />
      <div className="absolute top-[52%] right-[16%] w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FFF] via-[#D8CFC0] to-[#8C7D68] shadow-[1px_3px_6px_rgba(115,100,85,0.12)] z-15 lg:block hidden animate-slower-float" />

      {/* 5. Primary Layout Frame */}
      <div className="max-w-7xl mx-auto w-full px-6 py-6 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 flex-grow">
        
        {/* LEFT COLUMN: Editorial Content Overlay */}
        <div className="lg:col-span-5 flex flex-col justify-center text-left space-y-6">
          
          {/* Tag Pill resembling the mockup's neat bullet block */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-stone-100/80 border border-stone-200/50 rounded-full px-4 py-1.5 w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#8C7D68] animate-pulse" />
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.16em] text-stone-600 uppercase">
              PREMIUM KITCHENS, CRAFTED FOR YOU
            </span>
          </motion.div>

          {/* Majestic Hero Headline matching the bold typographic hierarchy */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-[2.6rem] sm:text-[3.5rem] lg:text-[4rem] font-display font-bold text-stone-900 tracking-tight leading-[1.1]"
          >
            Designed <br /> Around Life.
          </motion.h2>

          {/* Soft-styled editorial description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-stone-600 font-sans text-sm md:text-base leading-relaxed max-w-md font-normal"
          >
            Luxury kitchens that blend timeless design, smart functionality, and exceptional quality for the way you live today. Experience a tailored architectural vision crafted from organic marble, solid ash woods, and beautiful hand-fitted cabinetry.
          </motion.p>

          {/* Majestic CTAs Group */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap gap-4 items-center pt-2"
          >
            {/* Primary Filled Beige Button with Circular Icon */}
            <button
              onClick={onExplore}
              className="flex items-center space-x-3 px-6 py-3.5 bg-[#8C7D68] text-white rounded-full text-xs font-semibold tracking-wider hover:bg-stone-900 transition-all duration-300 focus:outline-none cursor-pointer group shadow-lg shadow-stone-800/10"
            >
              <span>Explore Collections</span>
              <div className="w-5 h-5 rounded-full bg-white text-stone-900 flex items-center justify-center group-hover:scale-105 transition-transform">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            {/* View Work Button */}
            <button
              onClick={onBook}
              className="flex items-center space-x-3 px-5 py-3.5 border border-stone-300 rounded-full text-xs font-semibold tracking-wider text-stone-800 hover:border-stone-900 transition-all focus:outline-none cursor-pointer group"
            >
              <div className="w-5 h-5 rounded-full bg-stone-100 flex items-center justify-center group-hover:bg-stone-900 group-hover:text-white transition-colors">
                <Play className="w-2.5 h-2.5 fill-current" />
              </div>
              <span>View Our Work</span>
            </button>
          </motion.div>

          {/* Seamless Micro-Customizer block embedded inside content column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="bg-white/40 backdrop-blur-[8px] border border-stone-200/40 rounded-2xl p-4 max-w-sm shadow-[0_8px_20px_rgba(140,125,104,0.04)]"
          >
            <div className="text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-2 flex items-center justify-between">
              <span>Dynamic Texture Studio</span>
              <Sparkles className="w-3.5 h-3.5 text-[#8C7D68]" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Cabinet Timber Switcher */}
              <div>
                <label className="text-[9px] font-bold text-stone-650 uppercase tracking-wider block mb-1">
                  Wood Base
                </label>
                <div className="flex gap-1.5">
                  {[
                    { id: 'oak', color: 'bg-amber-100', label: 'Ash Oak' },
                    { id: 'walnut', color: 'bg-stone-700', label: 'Walnut' },
                    { id: 'obsidian', color: 'bg-zinc-900', label: 'Charcoal' }
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setCabinetColor(btn.id as any)}
                      title={btn.label}
                      className={`w-5 h-5 rounded-full transition-all cursor-pointer relative ${btn.color} ${
                        cabinetColor === btn.id ? 'scale-110 ring-2 ring-stone-900 ring-offset-1' : 'opacity-80 hover:scale-105'
                      }`}
                    >
                      {cabinetColor === btn.id && (
                        <Check className="w-3 h-3 text-white stroke-[3] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Countertop Stone Switcher */}
              <div>
                <label className="text-[9px] font-bold text-stone-650 uppercase tracking-wider block mb-1">
                  Marble Slab
                </label>
                <div className="flex gap-1.5">
                  {[
                    { id: 'calacatta', color: 'bg-stone-50 border border-stone-300', label: 'Calacatta' },
                    { id: 'charcoal', color: 'bg-stone-600', label: 'Soapstone' }
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setCountertopStyle(btn.id as any)}
                      title={btn.label}
                      className={`w-5 h-5 rounded-full transition-all cursor-pointer relative ${btn.color} ${
                        countertopStyle === btn.id ? 'scale-110 ring-2 ring-stone-900 ring-offset-1' : 'opacity-80 hover:scale-105'
                      }`}
                    >
                      {countertopStyle === btn.id && (
                        <Check className={`w-3 h-3 stroke-[3] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
                          btn.id === 'calacatta' ? 'text-stone-800' : 'text-white'
                        }`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Immense Staging Area representing the Mockup Platform Centerpiece */}
        <div className="lg:col-span-7 flex justify-center items-center relative py-6 md:py-12 min-h-[500px]">
          
          {/* Transparent Ambient Spotlight Glow */}
          <div className="absolute w-[85%] h-[85%] rounded-full bg-orange-100/30 blur-3xl z-0 pointer-events-none" />

          {/* 1. Floor Shadow with beautiful 3D float physics dynamics */}
          <motion.div 
            animate={{
              scaleX: [1, 0.90, 1],
              scaleY: [1, 0.80, 1],
              opacity: [0.26, 0.12, 0.26],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-[2%] w-[94%] left-[3%] h-[36px] rounded-[50%] bg-stone-950/25 blur-xl mix-blend-multiply z-0 pointer-events-none"
          />

          {/* 2. Unified Floating Showcase Stage (Both Pedestal and Image inside to float in perfect sync) */}
          <motion.div
            animate={{ 
              y: [0, -14, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-full max-w-lg md:max-w-xl flex items-center justify-center z-10 p-4 pb-12"
          >
            {/* Dynamic Container for perfect alignment of Image + Pedestal */}
            <div className="relative w-full flex flex-col items-center">
              
              {/* 3D Pedestal Platform (Centered at bottom and matched perfectly to image width) */}
              <div className="absolute bottom-[-24px] left-[4%] right-[4%] h-[60px] md:h-[80px] z-0 select-none pointer-events-none">
                
                {/* Backglow of platform */}
                <div className="absolute inset-x-12 -top-6 bottom-6 rounded-[50%] bg-amber-200/15 blur-xl animate-pulse" />

                {/* Pedestal Cylinder Side Wall (fluted wood slats creating height) */}
                <div className="absolute inset-0 rounded-[50%] bg-gradient-to-b from-[#8C7D68] to-[#594E3F] border border-[#736453]/40 overflow-hidden shadow-[inset_0_4px_12px_rgba(0,0,0,0.15)]">
                  {/* Fluted walnut slat texture */}
                  <div className="absolute inset-0 opacity-25 bg-[linear-gradient(90deg,transparent_45%,#000_50%,transparent_55%)] bg-[size:16px_100%]" />
                </div>

                {/* Pedestal Metallic Brass Rim */}
                <div className="absolute inset-x-0.5 top-[2px] h-[35%] rounded-[50%] bg-gradient-to-r from-[#D7C49E] via-[#A3927D] to-[#5C503F] border-b border-[#524637]/60 shadow-[0_4px_8px_rgba(0,0,0,0.18)]" />

                {/* Pedestal Top Board-Matched Deck */}
                <div className="absolute inset-x-[2px] top-[1px] bottom-[14px] rounded-[50%] bg-gradient-to-tr from-[#FAF8F4] via-white to-stone-50 border border-[#FAF8F4] shadow-[inset_0_3px_6px_rgba(255,255,255,0.85),0_3px_8px_rgba(140,125,104,0.06)] flex items-center justify-center">
                  {/* Inlay Ring */}
                  <div className="absolute inset-2.5 rounded-[50%] border-2 border-[#8C7D68]/15" />
                  {/* Radial golden sheen */}
                  <div className="absolute inset-0 rounded-[50%] bg-gradient-to-tr from-amber-400/0 via-amber-300/12 to-amber-500/0 pointer-events-none" />
                </div>

              </div>

              {/* Render Image Frame under filter logic for Material Switching */}
              <motion.div 
                style={{
                  filter: `
                    hue-rotate(${
                      cabinetColor === 'walnut' ? '14deg' : cabinetColor === 'obsidian' ? '180deg' : '0deg'
                    }) 
                    contrast(${cabinetColor === 'obsidian' ? '110%' : '100%'}) 
                    brightness(${
                      cabinetColor === 'obsidian' ? '86%' : countertopStyle === 'charcoal' ? '92%' : '100%'
                    })
                  `
                }}
                whileHover={{ scale: 1.018 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-[2rem] overflow-hidden z-10 shadow-[0_22px_55px_rgba(115,100,85,0.22)] border border-white/50 w-full"
              >
                <img 
                  src={kitchenHeroImg} 
                  alt="TZENIX Bespoke Premium Kitchen Island" 
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover rounded-[2rem] transform hover:scale-[1.008] transition-transform duration-500 ease-out"
                />
                
                {/* Soft responsive indicator showing which style is selected */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 backdrop-blur-md bg-stone-900/40 px-3.5 py-1.5 rounded-full text-[9px] font-mono uppercase tracking-widest text-[#FAF8F4] flex items-center gap-1.5 border border-white/10 z-20">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  <span>SPEC: {cabinetColor.toUpperCase()} / {countertopStyle.toUpperCase()}</span>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* 3. Overlaid Premium Glassmorphic Navigation Badges */}
          <FloatingCard 
            title="Custom Design" 
            icon={<Compass className="w-5 h-5" />}
            positionClass="top-[14%] left-[-2%] xl:left-[8%]"
            delay={0.1}
            onClick={() => setActiveModalId('custom')}
          />

          <FloatingCard 
            title="Premium Materials" 
            icon={<Gem className="w-5 h-5" />}
            positionClass="top-[25%] right-[-1%] xl:right-[10%]"
            delay={0.3}
            onClick={() => setActiveModalId('materials')}
          />

          <FloatingCard 
            title="Smart Storage" 
            icon={<Archive className="w-5 h-5" />}
            positionClass="bottom-[12%] right-[2%] xl:right-[12%]"
            delay={0.5}
            onClick={() => setActiveModalId('storage')}
          />

        </div>

      </div>

      {/* 6. Lower Row Feature Columns matching the bottom strip of the mockup exactly */}
      <div className="max-w-7xl mx-auto w-full border-t border-stone-200/50 pt-8 pb-10 px-6 z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-5 lg:gap-8 divide-x divide-stone-200/50">
          {[
            {
              title: "Bespoke Designs",
              desc: "Tailored to your space and lifestyle.",
              icon: <Compass className="w-5 h-5 text-[#8C7D68]" />
            },
            {
              title: "Premium Materials",
              desc: "Sourced for durability and elegance.",
              icon: <Gem className="w-5 h-5 text-[#8C7D68]" />
            },
            {
              title: "Expert Craftsmanship",
              desc: "Precision in every small detail.",
              icon: <Sparkles className="w-5 h-5 text-[#8C7D68]" />
            },
            {
              title: "Timeless Quality",
              desc: "Built to inspire for years to come.",
              icon: <Heart className="w-5 h-5 text-[#8C7D68]" />
            }
          ].map((feat, idx) => (
            <div 
              key={idx} 
              className={`group flex flex-col space-y-2.5 p-3 px-4 first:pl-0 hover:bg-white/30 rounded-2xl transition-all duration-300 border-none`}
            >
              <div className="p-1.5 w-fit rounded-lg bg-stone-100/80 group-hover:bg-[#8C7D68]/10 transition-colors">
                {feat.icon}
              </div>
              <div>
                <h4 className="font-display font-semibold text-stone-900 text-xs sm:text-sm tracking-wide">
                  {feat.title}
                </h4>
                <p className="text-stone-500 font-sans text-[11px] mt-0.5 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. POPUP MODALS FOR HOTSPOT BADGES */}
      <AnimatePresence>
        {activeModalId && activeModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/20 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 25 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="relative w-full max-w-2xl bg-[#FAF8F4] border border-stone-200 rounded-[28px] p-6 md:p-8 shadow-2xl overflow-hidden"
            >
              {/* Closing Trigger */}
              <button
                type="button"
                onClick={() => setActiveModalId(null)}
                className="absolute top-4 right-4 p-2 text-stone-500 hover:text-stone-900 bg-white border border-stone-200 hover:border-stone-400 rounded-full transition-all focus:outline-none cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                
                {/* Modal Visual Area */}
                <div className="flex flex-col items-center justify-center p-6 bg-white border border-stone-200/60 rounded-2xl w-full md:w-1/3 shadow-sm">
                  <div className="mb-4 text-[#8C7D68] p-3 bg-stone-100 rounded-xl">
                    {activeModalData.icon}
                  </div>
                  <span className="text-[10px] font-bold font-mono tracking-widest text-stone-400 uppercase text-center">
                    Tzenix Standard
                  </span>
                </div>

                {/* Modal Info Block */}
                <div className="w-full md:w-2/3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7D68] block mb-1">
                    Philosophical Pillars
                  </span>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-stone-900 leading-tight">
                    {activeModalData.title}
                  </h3>
                  <p className="text-xs italic text-stone-500 mt-1 mb-4 leading-normal">
                    {activeModalData.subtitle}
                  </p>
                  
                  <p className="text-xs md:text-sm text-stone-600 font-sans leading-relaxed mb-5">
                    {activeModalData.description}
                  </p>

                  <div className="space-y-2.5">
                    {activeModalData.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start space-x-2.5">
                        <div className="mt-1 w-4 h-4 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5 text-[#8C7D68] stroke-[3]" />
                        </div>
                        <span className="text-xs text-stone-700 leading-relaxed font-sans">
                          {bullet}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Footer Button Inside Modal */}
              <div className="flex justify-end gap-3 mt-8 border-t border-stone-200/55 pt-4">
                <button
                  onClick={() => {
                    setActiveModalId(null);
                    onBook();
                  }}
                  className="flex items-center space-x-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-full text-xs font-semibold hover:shadow-md cursor-pointer transition-all"
                >
                  <span>Request Dynamic Build Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
