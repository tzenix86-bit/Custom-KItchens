import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CollectionItem } from '../types';
import { FileText, Sliders, ExternalLink, Sparkles, Check, ArrowRight } from 'lucide-react';

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedSuite, setSelectedSuite] = useState<CollectionItem | null>(null);
  const [specRequested, setSpecRequested] = useState<boolean>(false);
  const [requesterEmail, setRequesterEmail] = useState<string>('');

  const collections: CollectionItem[] = [
    {
      id: 'parisian-minimalist',
      title: 'The Parisian Minimalist',
      category: 'minimalist',
      description: 'An elegant, fluid composition using hand-selected Carrara marble slab panels, hidden handle-less cabinet frames, and clean architectural alignment designed for spacious penthouse lofts.',
      material: 'Carrara Marble & Matte White Lacquered Beechwood',
      colorPalette: ['#FFFFFF', '#EAE6DF', '#BDB7AB'],
      imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
      features: ['Symmetrical book-matched stone detailing', 'German soft-glide drawer runners', 'Integrated custom LED strip paths']
    },
    {
      id: 'modern-oak',
      title: 'The Nordic Oak Slat',
      category: 'modern-oak',
      description: 'Inspired by Scandinavian organic textures. Features custom fluted solid European white oak cabinet panels, matte-brushed satin nickel fixtures, and durable quartz composite workspaces.',
      material: 'Solid European Ash Oak & Quartzite',
      colorPalette: ['#E6DFD3', '#C4B59F', '#7C6F5A'],
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      features: ['Hand-milled vertical fluted timber slats', 'Seamless under-sink matching wood sorting system', 'Integrated charging drawer vaults']
    },
    {
      id: 'brutalist-slab',
      title: 'The Brutalist Concrete Slab',
      category: 'industrial',
      description: 'Bold structural confidence. A pairing of solid poured concrete surfaces with charred architectural larch wood (Shou Sugi Ban) for striking contrast and fire-tempered longevity.',
      material: 'Poured Concrete & Charred Shou Sugi Ban Wood',
      colorPalette: ['#8A8A8A', '#4F4F4F', '#1C1917'],
      imageUrl: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80',
      features: ['Cast-in-place monolith slab layouts', 'Integrated touch-to-open latch sensors', 'Corrosion-proof dark graphite alloy trim']
    },
    {
      id: 'classic-heritage',
      title: 'The British Manor Heritage',
      category: 'warm-classic',
      description: 'A sophisticated contemporary classic. Inset shaker cabinet frame details painted in high-society deep culinary sage, paired with thick luxury solid brass handles and premium walnut drawers.',
      material: 'Sage Green Hardwood & Sourced Solid Brass Hardware',
      colorPalette: ['#5E6A5A', '#EAE6DF', '#8C7A5C'],
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
      features: ['Classic solid wood inset shaker panel frames', 'Butlers fireclay farmhouse double apron sink', 'Dovetail-joined solid walnut drawer boxes']
    }
  ];

  const filteredCollections = activeCategory === 'all' 
    ? collections 
    : collections.filter(item => item.category === activeCategory);

  const categories = [
    { id: 'all', label: 'All Layouts' },
    { id: 'minimalist', label: 'Minimalist' },
    { id: 'modern-oak', label: 'Organic Oak' },
    { id: 'industrial', label: 'Industrial Slab' },
    { id: 'warm-classic', label: 'Warm Heritage' }
  ];

  const handleBrochureRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (requesterEmail) {
      setSpecRequested(true);
      setTimeout(() => {
        setSpecRequested(false);
        setRequesterEmail('');
        setSelectedSuite(null);
      }, 3500);
    }
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-stone-50 border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center space-x-2 bg-stone-200/50 rounded-full px-3 py-1 mb-4">
              <Sparkles className="w-3 h-3 text-[#8C7D68]" />
              <span className="text-[10px] font-bold tracking-[0.15em] text-stone-600 uppercase">
                CURATED INSPIRATION SUITES
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-stone-900 tracking-tight">
              Aesthetic Architectural Collections
            </h3>
            <p className="text-stone-500 text-sm mt-2 max-w-xl font-sans">
              Choose from our five central designer frameworks, each fully scaleable and customizable to the layout dynamics of your home.
            </p>
          </div>

          {/* Category Filter Toggles */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0 max-w-lg">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider cursor-pointer transition-all duration-300 focus:outline-none ${
                  activeCategory === cat.id 
                    ? 'bg-stone-900 text-white shadow-sm' 
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Collections Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredCollections.map((suite) => (
            <motion.div
              layout
              key={suite.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="group bg-white rounded-3xl overflow-hidden border border-stone-200/60 hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
            >
              
              {/* Photo Frame with zoom details on hover */}
              <div className="relative overflow-hidden aspect-[16/10] bg-stone-100">
                <img 
                  src={suite.imageUrl} 
                  alt={suite.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Category Floating label */}
                <div className="absolute top-4 left-4 backdrop-blur-md bg-stone-900/60 text-white text-[9px] font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full border border-white/20">
                  {suite.category.replace('-', ' ')}
                </div>

                {/* Micro-hover card reveal details overlay */}
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end justify-end p-6">
                  <motion.div 
                    initial={{ y: 10 }}
                    whileInView={{ y: 0 }}
                    className="w-10 h-10 rounded-full bg-white/90 text-stone-900 flex items-center justify-center shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </motion.div>
                </div>
              </div>

              {/* Text / Specification Details */}
              <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <h4 className="text-xl md:text-2xl font-display font-semibold text-stone-900 leading-tight">
                    {suite.title}
                  </h4>
                  <p className="text-stone-500 text-xs font-mono tracking-wider mt-1">
                    Primary base: <span className="text-stone-700 font-semibold">{suite.material}</span>
                  </p>
                  
                  <p className="text-stone-600 text-xs md:text-sm mt-4 leading-relaxed font-sans">
                    {suite.description}
                  </p>

                  {/* Highlights Bullets */}
                  <div className="mt-6 flex flex-col space-y-2">
                    {suite.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8C7D68] mt-1.5 flex-shrink-0" />
                        <span className="text-stone-600 text-xs">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suite Footer action layout */}
                <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between">
                  {/* Inline Color Palette Display */}
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold tracking-wider text-stone-400 uppercase mr-1">
                      Palette:
                    </span>
                    <div className="flex gap-1.5">
                      {suite.colorPalette.map((col, cIdx) => (
                        <div 
                          key={cIdx} 
                          className="w-4 h-4 rounded-full border border-stone-200 shadow-sm"
                          style={{ backgroundColor: col }}
                          title={`Tone coordinates ${col}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Specification sheet dynamic button */}
                  <button
                    onClick={() => setSelectedSuite(suite)}
                    className="flex items-center space-x-2 text-xs font-semibold tracking-wider text-[#8C7D68] hover:text-[#7C6F5A] focus:outline-none cursor-pointer group"
                  >
                    <FileText className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
                    <span>Request Spec Sheet</span>
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* DYNAMIC BROCHURE MODAL OR SPEC SHEET REQUEST */}
      <AnimatePresence>
        {selectedSuite && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 max-w-md w-full relative shadow-2xl"
            >
              <button
                onClick={() => setSelectedSuite(null)}
                className="absolute top-4 right-4 p-2 text-stone-500 hover:text-stone-900 bg-stone-50 border border-stone-200 rounded-full focus:outline-none cursor-pointer"
              >
                <XIcon className="w-4 h-4" />
              </button>

              {!specRequested ? (
                <form onSubmit={handleBrochureRequest} className="flex flex-col space-y-4">
                  <div className="text-center mb-4">
                    <div className="mx-auto w-12 h-12 rounded-full bg-[#8C7D68]/10 text-[#8C7D68] flex items-center justify-center mb-3">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-display font-bold text-stone-900">
                      Request Suite Blueprint Sheet
                    </h4>
                    <p className="text-xs text-stone-500 mt-1">
                      Review complete material sources, architectural elevations, and layout modules for <span className="font-semibold text-stone-800">{selectedSuite.title}</span>.
                    </p>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-stone-600 uppercase tracking-widest block mb-1">
                      Your Corporate or Personal Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. user@tzenix.com"
                      value={requesterEmail}
                      onChange={(e) => setRequesterEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C7D68]/30 focus:border-[#8C7D68] bg-[#FAF8F4]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-stone-900 text-white rounded-full text-xs font-semibold tracking-wider hover:bg-[#8C7D68] transition-colors focus:outline-none flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Email Me the Spec Brochures</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 flex flex-col items-center justify-center"
                >
                  <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-4 border border-green-200/50">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="text-base font-display font-bold text-stone-900">
                    Schedules Dispatched Successfully!
                  </h4>
                  <p className="text-xs text-stone-500 mt-2 max-w-xs leading-relaxed">
                    A beautiful, detailed spatial planner blueprint regarding <span className="text-stone-800 font-semibold">{selectedSuite.title}</span> has been compiled and emailed to <span className="text-[#8C7D68] font-bold">{requesterEmail}</span>.
                  </p>
                  <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest mt-6 animate-pulse">
                    Closing dialog frame...
                  </span>
                </motion.div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

// Minimalist local helper close icon
function XIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinelinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
