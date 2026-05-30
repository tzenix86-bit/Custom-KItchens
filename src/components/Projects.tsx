import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, MapPin, Ruler, Check, ChevronRight, X } from 'lucide-react';

export default function Projects() {
  const [selectedProjectIdx, setSelectedProjectIdx] = useState<number | null>(null);
  const [modalImgLoaded, setModalImgLoaded] = useState(false);

  const projects = [
    {
      title: "The Chelsea Penthouse",
      location: "London, UK",
      size: "42 m²",
      style: "The Parisian Minimalist",
      desc: "Designed to merge a double-height dining conservatory with an interactive culinary kitchen island. High-output induction hobs are completely hidden beneath the matching marble surface.",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
      highResImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=90",
      specList: [
        "Hidden wireless inductive surface chargers nested in the stone",
        "Dual integrated column climate-controlled wine cellars",
        "Precision brass hand-patinated fluting profiles"
      ]
    },
    {
      title: "West Hollywood Oasis",
      location: "Los Angeles, CA, USA",
      size: "55 m²",
      style: "The Nordic Oak Slat",
      desc: "An indoor-outdoor kitchen plan. Features custom hydraulic double-glazed windows that fold back completely, exposing the solid timber kitchen island platform directly to the pool deck.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      highResImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90",
      specList: [
        "Special treated marine-grade moisture-seal solid ash coatings",
        "Integrated dual-zone concealed refrigerator panels",
        "Seamless terrazzo-cast undermount culinary sinks"
      ]
    },
    {
      title: "Villa Cap d'Antibes",
      location: "Cote d'Azur, France",
      size: "68 m²",
      style: "The British Manor Heritage",
      desc: "A massive multi-island mansion layout. Blends heritage molding detailing painted in traditional culinary sage with state-of-the-art steam ovens and bespoke copper pot racks.",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      highResImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=90",
      specList: [
        "Four-basin split fireclay apron setup with touchless spouts",
        "Central high-society pastry creation cold-slated marble block",
        "Concealed walk-in scullery backup kitchen access passage line"
      ]
    }
  ];

  // Preload all thumbnail and high-resolution images on component mount
  useEffect(() => {
    projects.forEach((proj) => {
      // Preload thumbnail/main image
      const imgThumb = new Image();
      imgThumb.src = proj.image;

      // Preload high-resolution image
      const imgHighRes = new Image();
      imgHighRes.src = proj.highResImage;
    });
  }, []);

  const activeProject = selectedProjectIdx !== null ? projects[selectedProjectIdx] : null;

  return (
    <section className="py-24 px-6 md:px-12 bg-[#FAF8F4] border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Title details */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-amber-50 rounded-full px-3.5 py-1 mb-4 select-none">
            <Sparkles className="w-3.5 h-3.5 text-[#8C7D68]" />
            <span className="text-[10px] font-bold tracking-[0.15em] text-[#8C7D68] uppercase font-display">
              RECENT RESIDENTIAL WORK
            </span>
          </div>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-stone-950">
            Globally Dispatched Masterpieces
          </h3>
          <p className="text-stone-500 text-sm mt-3 font-sans">
            Step inside dynamic luxury private estates styled, milled, and custom-assembled under the rigid TZENIX hand-fitted system.
          </p>
        </div>

        {/* Dynamic Bento Grid of Projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                opacity: { duration: 0.6, delay: idx * 0.12, ease: "easeOut" },
                y: { type: "spring", stiffness: 80, damping: 15, delay: idx * 0.12 }
              }}
              whileHover={{ 
                y: -8,
                scale: 1.025,
                boxShadow: "0 25px 55px -12px rgba(115, 100, 85, 0.18), 0 12px 24px -10px rgba(0, 0, 0, 0.04)",
                transition: { type: "spring", stiffness: 260, damping: 22 }
              }}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200/50 transition-colors duration-300 flex flex-col justify-between cursor-pointer group shadow-[0_10px_35px_rgba(115,100,85,0.04)]"
              onClick={() => {
                setModalImgLoaded(false);
                setSelectedProjectIdx(idx);
              }}
            >
              
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                />
                
                <div className="absolute top-4 left-4 bg-white/95 text-stone-900 border border-stone-100 px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 text-[#8C7D68]" />
                  <span>{proj.location}</span>
                </div>
              </div>

              <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <h4 className="text-lg font-display font-semibold text-stone-950 group-hover:text-[#8C7D68] transition-colors leading-snug">
                    {proj.title}
                  </h4>
                  <p className="text-stone-500 text-xs font-sans mt-1">
                    Style Suite: <strong className="text-stone-700 font-medium">{proj.style}</strong>
                  </p>
                  
                  <p className="text-stone-600 text-xs mt-3 leading-relaxed font-sans line-clamp-3">
                    {proj.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-50 flex items-center justify-between text-xs text-stone-500 font-semibold uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Ruler className="w-3.5 h-3.5 text-[#8C7D68]" />
                    <span>Area: {proj.size}</span>
                  </div>
                  
                  <div className="flex items-center text-[#8C7D68] group-hover:translate-x-1.5 transition-transform duration-300">
                    <span>Inspect Interior</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* DYNAMIC CASE STUDY OVERLAYS */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 max-w-2xl w-full relative shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => {
                  setSelectedProjectIdx(null);
                  setModalImgLoaded(false);
                }}
                className="absolute top-4 right-4 p-2 text-stone-500 hover:text-stone-900 bg-stone-50 border border-stone-200 rounded-full focus:outline-none cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                
                {/* Visual Cover inside dialog */}
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-stone-150 shadow-[inset_0_2px_8px_rgba(0,0,0,0.06)]">
                  {/* Premium Skeleton loader overlay with subtle pulse that fades cleanly */}
                  {!modalImgLoaded && (
                    <div className="absolute inset-0 bg-stone-100 flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full border-2 border-stone-200 border-t-[#8C7D68] animate-spin" />
                    </div>
                  )}
                  <img 
                    src={activeProject.highResImage} 
                    alt={activeProject.title} 
                    referrerPolicy="no-referrer"
                    onLoad={() => setModalImgLoaded(true)}
                    className={`w-full h-full object-cover transition-all duration-500 ease-out ${
                      modalImgLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-[1.015] blur-sm'
                    }`}
                  />
                  <div className="absolute bottom-4 left-4 bg-stone-900/75 backdrop-blur-sm border border-white/10 text-white rounded-full py-1.5 px-4 text-xs font-medium z-10">
                    {activeProject.location}
                  </div>
                </div>

                {/* Case details block */}
                <div>
                  <span className="text-[10px] font-bold text-[#8C7D68] uppercase tracking-wider block">
                    {activeProject.style} Suite Case Study
                  </span>
                  <h4 className="text-2xl font-display font-medium text-stone-950 mt-1 leading-tight">
                    {activeProject.title}
                  </h4>
                  
                  <p className="text-stone-600 text-xs md:text-sm font-sans mt-3 leading-relaxed">
                    {activeProject.desc}
                  </p>
                </div>

                {/* Built-in architectural highlights list */}
                <div className="border-t border-stone-100 pt-5 space-y-3.5">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    Architectural Specifications Implemented:
                  </span>
                  {activeProject.specList.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full bg-[#8C7D68]/10 text-[#8C7D68] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-stone-700 text-xs leading-relaxed font-sans">
                        {spec}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Simple Close action bar */}
                <div className="flex justify-end pt-4 border-t border-stone-50">
                  <button
                    onClick={() => {
                      setSelectedProjectIdx(null);
                      setModalImgLoaded(false);
                    }}
                    className="px-6 py-2.5 bg-stone-900 hover:bg-stone-850 text-white rounded-full text-xs font-semibold tracking-wider transition-colors cursor-pointer"
                  >
                    Return to Blueprint Portfolio
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
