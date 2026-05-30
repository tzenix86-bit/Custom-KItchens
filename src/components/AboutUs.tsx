import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Hammer, Users, Heart, Zap, Check, ChevronDown, Award } from 'lucide-react';

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState<'philosophies' | 'materials' | 'timeline'>('philosophies');

  const milestones = [
    { year: '2014', title: 'Studio Influx', desc: 'Sourced first European walnut batch & configured traditional routing workshops.' },
    { year: '2018', title: 'Symmetrical Living', desc: 'Pioneered book-matching stone algorithms, merging layout symmetry across surfaces.' },
    { year: '2022', title: 'Carbon & Slate', desc: 'Introduced eco-conscious certified forest management frameworks across all source lines.' },
    { year: 'Active', title: 'Tzenix Spatial Lab', desc: 'Delivering hand-fitted custom cabinetry layouts across high-end homes worldwide.' }
  ];

  const craftFactors = [
    {
      factor: "Joinery Architecture",
      tzenix: "Blind dovetail and sliding-locking mortise, 100% solid construction.",
      standard: "Stapled chipboard panels & metal L-bracket brackets."
    },
    {
      factor: "Chemical Varnishes",
      tzenix: "Zero-VOC, plant-based natural hard-wax oils, food-safe and allergy-safe.",
      standard: "Urea-formaldehyde base coatings that outgas over time."
    },
    {
      factor: "Runner Mechanics",
      tzenix: "Dual dynamic self-aligning soft-close tracks, rated for 150,000 cycles.",
      standard: "Non-dampened roller tracks that catch and rattle."
    },
    {
      factor: "Stone Book-matching",
      tzenix: "Quarried stone slabs cut sequentially to flow marble veins seamlessly.",
      standard: "Random composite tiles or fragmented low-tier scraps."
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-[#FAF8F4] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Visual Presentation with Big Typography Quote */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center space-x-2 bg-[#8C7D68]/15 rounded-full px-3.5 py-1">
              <Award className="w-3.5 h-3.5 text-[#8C7D68]" />
              <span className="text-[10px] font-bold tracking-[0.14em] text-stone-700 uppercase">
                THE SOUL OF THE HOUSE
              </span>
            </div>

            <h3 className="text-4xl md:text-5xl font-sans font-medium tracking-tight text-stone-900 leading-tight">
              “A kitchen is more than timber and marble. It’s where mornings gain purpose.”
            </h3>

            <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed">
              At Tzenix, we consider visual minimalism to be the highest degree of structural elegance. By removing handles, optimizing cabinet widths, and aligning joint veins, we let the noble materials speak. Our design lab integrates raw engineering with beautiful daily performance.
            </p>

            {/* Micro-profile feature of our Lead Designer */}
            <div className="flex items-center space-x-4 p-4 bg-white border border-stone-200/50 rounded-2xl w-fit shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#8C7D68] text-white font-display font-bold flex items-center justify-center">
                TZ
              </div>
              <div>
                <h5 className="font-display font-semibold text-stone-950 text-xs tracking-wider">
                  Timothy Zenix
                </h5>
                <p className="text-stone-500 font-sans text-[10px] uppercase tracking-widest mt-0.5">
                  Principal Architect
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Philosophy Tabs and Craft Comparer */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Custom Tab Panel Selector */}
            <div className="border-b border-stone-200 flex gap-6 md:gap-10 pb-1">
              {[
                { id: 'philosophies', label: 'Our Principles' },
                { id: 'materials', label: 'Noble Sourcing' },
                { id: 'timeline', label: 'The Heritage' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-4 text-xs md:text-sm font-semibold tracking-widest uppercase cursor-pointer transition-colors relative focus:outline-none ${
                    activeTab === tab.id ? 'text-[#8C7D68]' : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="bottomTabLine"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-[#8C7D68]"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Contents with animations */}
            <div className="min-h-[200px]">
              {activeTab === 'philosophies' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                >
                  <div className="p-5 bg-white border border-stone-200/40 rounded-2xl">
                    <div className="w-8 h-8 rounded-lg bg-[#8C7D68]/10 text-[#8C7D68] flex items-center justify-center mb-3">
                      <Shield className="w-4 h-4" />
                    </div>
                    <h5 className="font-display font-bold text-stone-900 text-sm">Life-Proof Finish</h5>
                    <p className="text-stone-500 text-xs mt-1.5 leading-relaxed font-sans">
                      Our proprietary stone sealing technique ensures dynamic protection against citrus acids, culinary wines, and daily spills without artificial coatings.
                    </p>
                  </div>

                  <div className="p-5 bg-white border border-stone-200/40 rounded-2xl">
                    <div className="w-8 h-8 rounded-lg bg-[#8C7D68]/10 text-[#8C7D68] flex items-center justify-center mb-3">
                      <Hammer className="w-4 h-4" />
                    </div>
                    <h5 className="font-display font-bold text-stone-900 text-sm">German Frictionless Rails</h5>
                    <p className="text-stone-500 text-xs mt-1.5 leading-relaxed font-sans">
                      Every door and drawer runner in a Tzenix kitchen uses self-tensioning, quiet magnetic alignments to assure smooth glide year-after-year.
                    </p>
                  </div>

                  <div className="p-5 bg-white border border-stone-200/40 rounded-2xl">
                    <div className="w-8 h-8 rounded-lg bg-[#8C7D68]/10 text-[#8C7D68] flex items-center justify-center mb-3">
                      <Zap className="w-4 h-4" />
                    </div>
                    <h5 className="font-display font-bold text-stone-900 text-sm">Modular Adaptability</h5>
                    <p className="text-stone-500 text-xs mt-1.5 leading-relaxed font-sans">
                      Cabinet housings are structurally constructed to accommodate subsequent technical modifications or appliance upgrades seamlessly.
                    </p>
                  </div>

                  <div className="p-5 bg-white border border-stone-200/40 rounded-2xl">
                    <div className="w-8 h-8 rounded-lg bg-[#8C7D68]/10 text-[#8C7D68] flex items-center justify-center mb-3">
                      <Users className="w-4 h-4" />
                    </div>
                    <h5 className="font-display font-bold text-stone-900 text-sm">1-on-1 Support</h5>
                    <p className="text-stone-500 text-xs mt-1.5 leading-relaxed font-sans">
                      From drawing layouts during initial drafting to fine hand-finishes on delivery day, you will collaborate directly with an expert architect.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'materials' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="p-4 bg-white border border-stone-200/50 rounded-2xl flex items-start gap-4">
                    <div className="w-3.5 h-3.5 rounded-full bg-stone-300 border border-stone-400 mt-1 flex-shrink-0" />
                    <div>
                      <h6 className="font-semibold text-stone-950 text-xs">Solid European Ash & Oak Timber</h6>
                      <p className="text-stone-500 text-xs mt-0.5 leading-relaxed font-sans">
                        Sourced of eco-certified forests in Germany and Belgium, where logs are hand-searched and air-dried to precision moisture content inside state-of-the-art wind towers.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-stone-200/50 rounded-2xl flex items-start gap-4">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#EFEBE4] border border-stone-300 mt-1 flex-shrink-0" />
                    <div>
                      <h6 className="font-semibold text-stone-950 text-xs">Original Italian Calacatta Stone</h6>
                      <p className="text-stone-500 text-xs mt-0.5 leading-relaxed font-sans">
                        Direct quarry shipments from Carrara. Seamless blocks of elegant white marble exhibiting delicate warm-gold veins, carved sequentially for outstanding book-matched layouts.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-stone-200/50 rounded-2xl flex items-start gap-4">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#D4AF37] border border-amber-600/30 mt-1 flex-shrink-0" />
                    <div>
                      <h6 className="font-semibold text-stone-950 text-xs">Hand-Antiqued Raw Brass Alloys</h6>
                      <p className="text-stone-500 text-xs mt-0.5 leading-relaxed font-sans">
                        Never electroplated. Our copper-brass fixtures develop a gorgeous natural, warm, rich bronze-colored patina as you touch and operate details, showing real luxury maturity.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'timeline' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="relative pl-6 border-l border-stone-200 space-y-8"
                >
                  {milestones.map((item, mIdx) => (
                    <div key={mIdx} className="relative group">
                      <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#FAF8F4] border-2 border-stone-400 group-hover:border-[#8C7D68] transition-colors flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-stone-400 group-hover:bg-[#8C7D68] transition-colors" />
                      </div>
                      <span className="text-xs font-bold text-[#8C7D68] font-mono tracking-widest uppercase">
                        {item.year}
                      </span>
                      <h6 className="font-display font-semibold text-stone-900 text-sm mt-0.5">
                        {item.title}
                      </h6>
                      <p className="text-stone-500 text-xs mt-1 leading-relaxed font-sans max-w-lg">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Noble Standards vs Builder Grade comparison card */}
            <div className="bg-white border border-stone-200/50 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center space-x-2.5 mb-5 select-none">
                <Hammer className="w-5 h-5 text-[#8C7D68]" />
                <span className="text-xs font-bold tracking-widest text-[#8C7D68] uppercase font-display">
                  Tzenix Cabinet Specs vs Standard grades
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone-100 pb-2">
                      <th className="text-[10px] font-bold text-stone-400 uppercase tracking-widest pb-3">Joinery Factor</th>
                      <th className="text-[10px] font-bold text-[#8C7D68] uppercase tracking-widest pb-3 pl-3">TZENIX Design Suite</th>
                      <th className="text-[10px] font-bold text-stone-400 uppercase tracking-widest pb-3">Standard Builder Cabinets</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-50">
                    {craftFactors.map((f, fIdx) => (
                      <tr key={fIdx} className="hover:bg-amber-50/20 transition-all">
                        <td className="text-xs font-semibold text-stone-700 py-3.5 pr-2">{f.factor}</td>
                        <td className="text-xs text-stone-800 font-medium py-3.5 pl-3 border-l border-stone-100 flex items-start space-x-1.5">
                          <Check className="w-3.5 h-3.5 text-green-600 mt-0.5" />
                          <span>{f.tzenix}</span>
                        </td>
                        <td className="text-xs text-stone-400 py-3.5">{f.standard}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
