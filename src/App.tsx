import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import AboutUs from './components/AboutUs';
import Projects from './components/Projects';
import ContactForm from './components/ContactForm';
import { ArrowUp, Mail, Phone, MapPin, Sparkles, Instagram, Facebook } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Set up fine scroll progress tracker
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Smooth scroll handler to targeted section ID
  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 90; // Adjust for sticky header height
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Scroll spy listener to update header dots dynamically on user scrolls
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top indicator
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const sections = ['home', 'collections', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 130; // buffer offset

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF8F4] selection:bg-[#8C7D68]/20 selection:text-stone-900">
      
      {/* Dynamic luxury line progress bar tracking scrolling */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#8C7D68] origin-left z-50"
        style={{ scaleX }}
      />

      {/* Primary Floating Header Navigation */}
      <Header 
        activeSection={activeSection} 
        onNavigate={scrollToSection} 
      />

      {/* Elegant 5-dot Vertical Navigation Indicator on Right Side representing active sections */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center space-y-4 bg-white/45 backdrop-blur-[12px] border border-stone-200/40 p-2.5 rounded-full shadow-[0_8px_24px_rgba(115,100,85,0.04)] select-none">
        {[
          { id: 'home', label: 'Home' },
          { id: 'collections', label: 'Collections' },
          { id: 'about', label: 'Philosophy' },
          { id: 'projects', label: 'Portfolio' },
          { id: 'contact', label: 'Consultation' }
        ].map((sec) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className="group relative flex items-center justify-center p-1 focus:outline-none cursor-pointer"
            title={sec.label}
          >
            {/* Hover Tooltip label and dot details */}
            <span className="absolute right-8 py-0.5 px-2 bg-stone-900 text-white text-[9px] font-sans font-medium tracking-widest uppercase rounded opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all origin-right pointer-events-none whitespace-nowrap shadow-md">
              {sec.label}
            </span>
            <div 
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeSection === sec.id 
                  ? 'bg-[#8C7D68] scale-125 ring-2 ring-[#8C7D68]/30 ring-offset-1' 
                  : 'bg-stone-300 group-hover:bg-stone-550'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Main Pages coordinates flow */}
      <main>
        
        {/* HOMEPAGE SECTION (Central Hero customizer + staging light ring) */}
        <section id="home">
          <Hero 
            onExplore={() => scrollToSection('collections')} 
            onBook={() => scrollToSection('contact')} 
          />
        </section>

        {/* CURATED SUITES OF Tzenix (Parisian, Nordic, etc.) */}
        <section id="collections">
          <Collections />
        </section>

        {/* WHY THE ARCHITECTURE STANDS APART stories */}
        <section id="about">
          <AboutUs />
        </section>

        {/* WORK SAMPLES & PRIVATE HOMES portfolio bento */}
        <section id="projects">
          <Projects />
        </section>

        {/* CUSTOM LAYOUT DESIGN COORDINATES CONSULTATION PLANNER */}
        <section id="contact">
          <ContactForm />
        </section>

      </main>

      {/* BOUTIQUE EDITORIAL FOOTER CHANNELS */}
      <footer className="bg-stone-900 text-stone-300 py-16 px-6 md:px-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Brand & Mission Statement */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="text-xl font-display font-bold tracking-[0.16em] text-white">
              TZENIX <span className="font-light text-stone-400 text-lg">Kitchens</span>
            </h4>
            <p className="text-stone-400 text-xs md:text-sm leading-relaxed font-sans max-w-sm">
              Symmetrical architectural beauty designed around patterns of spatial living. We formulate bespoke culinary anchors crafted with European timber, Calacatta stone, and high-society hardware.
            </p>
            
            {/* Socials Link Channels */}
            <div className="flex gap-4 pt-2">
              <a href="#instagram" className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:text-white hover:bg-[#8C7D68] transition-colors focus:outline-none">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:text-white hover:bg-[#8C7D68] transition-colors focus:outline-none">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Portfolio Links */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">
              Portfolios
            </h5>
            <div className="flex flex-col space-y-2.5 text-xs text-stone-400">
              <button onClick={() => scrollToSection('collections')} className="text-left hover:text-white transition-colors cursor-pointer">Minimalist Suite</button>
              <button onClick={() => scrollToSection('collections')} className="text-left hover:text-white transition-colors cursor-pointer">Nordic Slat Suite</button>
              <button onClick={() => scrollToSection('collections')} className="text-left hover:text-white transition-colors cursor-pointer">Manor Heritage Suite</button>
              <button onClick={() => scrollToSection('collections')} className="text-left hover:text-white transition-colors cursor-pointer">Brutalist Slab Suite</button>
            </div>
          </div>

          {/* Core Philosophie links */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">
              Philosophies
            </h5>
            <div className="flex flex-col space-y-2.5 text-xs text-stone-400">
              <button onClick={() => scrollToSection('about')} className="text-left hover:text-white transition-colors cursor-pointer">Noble Sourcing</button>
              <button onClick={() => scrollToSection('about')} className="text-left hover:text-white transition-colors cursor-pointer">Joinery Factors</button>
              <button onClick={() => scrollToSection('about')} className="text-left hover:text-white transition-colors cursor-pointer">Designers Studio</button>
              <button onClick={() => scrollToSection('projects')} className="text-left hover:text-white transition-colors cursor-pointer">Residential Case Studies</button>
            </div>
          </div>

          {/* Contact coordinates */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">
              Design Studios
            </h5>
            
            <div className="space-y-3.5 text-xs text-stone-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8C7D68] mt-0.5 flex-shrink-0" />
                <address className="not-italic leading-relaxed">
                  Suite 412, The Architectural Arc, Chelsea High Street, London, SW3 3QD
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C7D68] flex-shrink-0" />
                <span>+44 (20) 7946 0184</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8C7D68] flex-shrink-0" />
                <span>concierge@tzenix.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Copy alignments */}
        <div className="max-w-7xl mx-auto border-t border-stone-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500">
          <p>
            &copy; {new Date().getFullYear()} TZENIX Kitchens Ltd. All rights reserved under local trademark registrations.
          </p>
          <div className="flex gap-4 mt-4 sm:mt-0 select-none">
            <span className="hover:text-stone-300 transition-colors">Digital Privacy</span>
            <span>&bull;</span>
            <span className="hover:text-stone-300 transition-colors">Specifications Standard</span>
          </div>
        </div>
      </footer>

      {/* FLOATING RETURNING SLIDER BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scrollTop"
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 p-3 bg-stone-900 border border-stone-800 hover:bg-[#8C7D68] text-white rounded-full shadow-lg cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-[#8C7D68]/30 group"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
