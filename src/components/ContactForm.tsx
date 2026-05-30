import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, Check, ArrowRight, Loader2, Calendar, DollarSign, PenTool, ClipboardCheck } from 'lucide-react';
import { BookingForm } from '../types';

export default function ContactForm() {
  const [formData, setFormData] = useState<BookingForm>({
    name: '',
    email: '',
    phone: '',
    stylePreference: 'minimalist',
    timeline: '3-6 months',
    budget: '$35k - $60k',
    details: ''
  });

  const [kitchenLayout, setKitchenLayout] = useState<'galley' | 'lshape' | 'island' | 'ushape'>('island');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [complete, setComplete] = useState<boolean>(false);

  // Dynamic estimate generator based on layout & budget selections
  const calculateEstimate = () => {
    let drafting = 16;
    let milling = 50;
    let installation = 24;

    if (kitchenLayout === 'galley') { drafting = 12; milling = 35; installation = 16; }
    else if (kitchenLayout === 'ushape') { drafting = 20; milling = 65; installation = 32; }
    else if (kitchenLayout === 'lshape') { drafting = 14; milling = 42; installation = 20; }

    return { drafting, milling, installation, total: drafting + milling + installation };
  };

  const estimate = calculateEstimate();

  const handleLayoutChange = (id: 'galley' | 'lshape' | 'island' | 'ushape') => {
    setKitchenLayout(id);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitBlueprint = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setComplete(true);
    }, 2000);
  };

  const layoutSchematics = {
    galley: {
      name: "Symmetric Galley Plan",
      ratio: "Double counter, parallel pathways.",
      svg: (
        <svg className="w-full h-full max-h-[120px]" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="160" height="20" rx="3" fill="#EAE6DF" stroke="#8C7D68" strokeWidth="2" />
          <rect x="20" y="80" width="160" height="20" rx="3" fill="#EAE6DF" stroke="#8C7D68" strokeWidth="2" />
          <circle cx="100" cy="30" r="5" fill="#8C7D68" />
          <line x1="60" y1="55" x2="140" y2="55" stroke="#BDB7AB" strokeDasharray="3 3" />
        </svg>
      )
    },
    lshape: {
      name: "Corner L-Shape Plan",
      ratio: "Optimal corner ergonomics.",
      svg: (
        <svg className="w-full h-full max-h-[120px]" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 20 H180 V40 H40 V100 H20 V20 Z" fill="#EAE6DF" stroke="#8C7D68" strokeWidth="2" />
          <circle cx="150" cy="30" r="5" fill="#8C7D68" />
          <line x1="60" y1="60" x2="140" y2="60" stroke="#BDB7AB" strokeDasharray="3 3" />
        </svg>
      )
    },
    island: {
      name: "Central Island Hub",
      ratio: "Social anchor, floating seating.",
      svg: (
        <svg className="w-full h-full max-h-[120px]" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="160" height="15" rx="2" fill="#FAF8F4" stroke="#8C7D68" strokeWidth="1.5" />
          <rect x="50" y="55" width="100" height="35" rx="4" fill="#EAE6DF" stroke="#8C7D68" strokeWidth="2" />
          <circle cx="100" cy="72.5" r="4" fill="#8C7D68" />
          <circle cx="130" cy="72.5" r="4" fill="#8C7D68" />
          <line x1="50" y1="105" x2="150" y2="105" stroke="#BDB7AB" strokeDasharray="3 3" strokeWidth="1.5" />
        </svg>
      )
    },
    ushape: {
      name: "Enclosed U-Shape Basin",
      ratio: "Maximum counter workspace, 3 walls.",
      svg: (
        <svg className="w-full h-full max-h-[120px]" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 20 H180 V100 H160 V40 H40 V100 H20 V20 Z" fill="#EAE6DF" stroke="#8C7D68" strokeWidth="2" />
          <circle cx="100" cy="30" r="5" fill="#8C7D68" />
          <line x1="60" y1="70" x2="140" y2="70" stroke="#BDB7AB" strokeDasharray="3 3" />
        </svg>
      )
    }
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Visual Estimator & Instructions */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center space-x-2 bg-[#8C7D68]/10 rounded-full px-3.5 py-1">
              <Compass className="w-3.5 h-3.5 text-[#8C7D68]" />
              <span className="text-[10px] font-bold tracking-[0.15em] text-[#8C7D68] uppercase font-display">
                BESPOKE PROJECT PLANNER
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-display font-bold text-stone-900 tracking-tight leading-tight">
              Letâs Outline Your <br />Kitchen Blueprint.
            </h3>

            <p className="text-stone-500 text-sm font-sans leading-relaxed">
              Design is a process of scientific precision. Tell us about the floor dynamics of your room, preferred timber, and realistic budgets. Our estimating engine draws instant project hours so you understand exactly how much detail goes into handcrafting.
            </p>

            {/* Dynamic Planner Estimation widget */}
            <div className="bg-[#FAF8F4] border border-stone-200/60 rounded-3xl p-6 shadow-sm">
              <span className="text-[10px] font-bold tracking-widest text-[#8C7D68] uppercase block mb-4">
                Instant Craftsmanship Estimation
              </span>

              {/* Layout Blueprint feedback */}
              <div className="flex gap-4 p-4 bg-white border border-stone-200/50 rounded-2xl items-center mb-6">
                <div className="w-20 h-20 bg-stone-50 rounded-xl border border-stone-200 p-2 flex items-center justify-center">
                  {layoutSchematics[kitchenLayout].svg}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-stone-850 font-display uppercase tracking-wider">
                    {layoutSchematics[kitchenLayout].name}
                  </h5>
                  <p className="text-[10px] font-sans text-stone-500 mt-1">
                    {layoutSchematics[kitchenLayout].ratio}
                  </p>
                </div>
              </div>

              {/* Interactive Hours breakdowns */}
              <div className="space-y-3.5">
                {[
                  { label: "Architectural Drafting", hours: estimate.drafting, icon: <PenTool className="w-4 h-4 text-stone-400" /> },
                  { label: "Milled Joinery Crafting", hours: estimate.milling, icon: <Compass className="w-4 h-4 text-stone-400" /> },
                  { label: "Hand-Assembly Installation", hours: estimate.installation, icon: <ClipboardCheck className="w-4 h-4 text-stone-400" /> }
                ].map((item, id) => (
                  <div key={id} className="flex justify-between items-center text-xs text-stone-600">
                    <div className="flex items-center space-x-2">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    <span className="font-mono font-medium text-stone-900">{item.hours} hrs</span>
                  </div>
                ))}

                <div className="border-t border-stone-200 mt-4 pt-4 flex justify-between items-center text-sm font-bold text-stone-900">
                  <span className="font-display">Total Dedicated Sinks/Steps</span>
                  <span className="font-mono text-[#8C7D68]">{estimate.total} custom hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Consultation Submission Planner Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!complete ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  onSubmit={handleSubmitBlueprint}
                  className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
                >
                  <h4 className="text-xl font-display font-semibold text-stone-950 mb-2">
                    Project Specifications Coordinator
                  </h4>

                  {/* 1. Layout Selection */}
                  <div>
                    <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block mb-3">
                      Select Kitchen Geometry Layout
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { id: 'island', label: 'Island Hub' },
                        { id: 'galley', label: 'Double Galley' },
                        { id: 'ushape', label: 'U-Shape Wall' },
                        { id: 'lshape', label: 'L-Shape Corner' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleLayoutChange(item.id as any)}
                          className={`py-3.5 px-2 rounded-xl text-xs font-semibold tracking-wide border transition-all cursor-pointer focus:outline-none ${
                            kitchenLayout === item.id 
                              ? 'bg-stone-900 text-white border-stone-900 shadow-sm' 
                              : 'bg-[#FAF8F4] text-stone-600 border-stone-200/80 hover:bg-stone-100'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Style & Timeline Choice */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="stylePreference" className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block mb-2">
                        Style Architecture Portfolio
                      </label>
                      <select
                        id="stylePreference"
                        name="stylePreference"
                        value={formData.stylePreference}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#FAF8F4] border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-[#8C7D68]/30 focus:outline-none focus:border-[#8C7D68]"
                      >
                        <option value="minimalist">The Parisian Minimalist</option>
                        <option value="modern-oak">The Nordic Oak Slat</option>
                        <option value="warm-classic">The British Manor Heritage</option>
                        <option value="industrial">The Brutalist Concrete Slab</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="timeline" className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block mb-2">
                        Project Launch Target
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#FAF8F4] border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-[#8C7D68]/30 focus:outline-none focus:border-[#8C7D68]"
                      >
                        <option value="immediate">Immediate installation / under construction</option>
                        <option value="3-6 months">Within 3 to 6 months</option>
                        <option value="6-12 months">6 to 12 months horizon</option>
                        <option value="dreaming">Curating future designs (Researching)</option>
                      </select>
                    </div>
                  </div>

                  {/* 3. Budget Bracket Sizing */}
                  <div>
                    <label htmlFor="budget" className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block mb-2">
                      Kitchen Allocation Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#FAF8F4] border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-[#8C7D68]/30 focus:outline-none focus:border-[#8C7D68]"
                    >
                      <option value="$25k - $35k">$25,000  $35,000 (Compact Suites)</option>
                      <option value="$35k - $60k">$35,000  $60,000 (Central Executive Standard)</option>
                      <option value="$60k - $100k">$60,000  $100,000 (Full Penthouse / Manor Spec)</option>
                      <option value="$100k+">$100,000+ (Multi-Island Ultra Premium Craft Master)</option>
                    </select>
                  </div>

                  {/* 4. Client Contacts block */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-stone-100 pt-5">
                    <div>
                      <label htmlFor="name" className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block mb-1.5">
                        Client Direct Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-[#8C7D68]/30 focus:outline-none focus:border-[#8C7D68]"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block mb-1.5">
                        Direct Email Coordinate
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="e.g. client@tzenix.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-[#8C7D68]/30 focus:outline-none focus:border-[#8C7D68]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="details" className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block mb-1.5">
                      Special architectural constraints or space specs (Optional)
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={3}
                      placeholder="Specify if concrete sub-floors, open chimney hoods, skylight placements etc."
                      value={formData.details}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-[#8C7D68]/30 focus:outline-none focus:border-[#8C7D68] resize-none"
                    />
                  </div>

                  {/* Submission Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-[#8C7D68] hover:bg-stone-900 text-white rounded-full text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center space-x-2.5 shadow-md hover:shadow-lg focus:outline-none cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Assembling Layout Options...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Architectural Profile</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border border-stone-200 rounded-3xl p-8 shadow-md text-center flex flex-col items-center justify-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-green-50 text-green-600 flex items-center justify-center border border-green-200">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>

                  <h4 className="text-xl font-display font-medium text-stone-900">
                    Estimates Assembled!
                  </h4>
                  
                  <p className="text-xs text-stone-500 max-w-sm leading-relaxed font-sans">
                    Thank you <span className="font-bold text-stone-850">{formData.name}</span>. Our structural designer has created an initial CAD model based on the <span className="font-bold text-[#8C7D68]">{kitchenLayout.toUpperCase()} {formData.stylePreference.toUpperCase()}</span> specifications.
                  </p>

                  <div className="w-full text-left p-4 bg-[#FAF8F4] border border-stone-200/50 rounded-2xl text-xs space-y-2.5 font-sans">
                    <div className="flex justify-between text-stone-500">
                      <span>Coordinates Assigned:</span>
                      <strong className="text-stone-800 font-medium">{formData.email}</strong>
                    </div>
                    <div className="flex justify-between text-stone-500">
                      <span>Design Level:</span>
                      <strong className="text-[#8C7D68]">{formData.budget} Elite Standard</strong>
                    </div>
                    <div className="flex justify-between text-stone-500">
                      <span>Assigned Craftsmen Setup:</span>
                      <strong className="text-stone-800 font-mono font-medium">{estimate.total} custom hrs</strong>
                    </div>
                  </div>

                  <p className="text-[10px] text-stone-400 font-sans italic">
                    A Tzenix designer will call you within 24 hours to schedule the first 1-on-1 virtual design session.
                  </p>

                  <button
                    onClick={() => {
                      setComplete(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        stylePreference: 'minimalist',
                        timeline: '3-6 months',
                        budget: '$35k - $60k',
                        details: ''
                      });
                    }}
                    className="mt-4 px-6 py-2 border border-stone-200 hover:border-stone-500 text-stone-600 text-xs font-semibold rounded-full transition-all cursor-pointer"
                  >
                    Adjust Another Schematic
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
