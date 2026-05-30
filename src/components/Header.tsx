import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'collections', label: 'Collections' },
    { id: 'about', label: 'About Us' },
    { id: 'projects', label: 'Projects' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-6 py-4 md:px-12 bg-[#FAF8F4]/80 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2 text-xl md:text-2xl tracking-[0.15em] font-bold text-stone-900 focus:outline-none cursor-pointer"
        >
          <span className="font-display">TZENIX</span>
          <span className="font-light text-stone-500 text-lg md:text-xl font-sans tracking-[0.2em] ml-1">Kitchens</span>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="relative py-1 text-sm font-medium tracking-wider text-stone-700 hover:text-stone-900 transition-colors cursor-pointer group focus:outline-none"
              >
                {item.label}
                {isActive && (
                  <motion.span 
                    layoutId="activeDot"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-stone-700"
                    transition={{ type: 'spring', sharpness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* CTA Get In Touch */}
        <div className="hidden md:block">
          <button
            onClick={() => handleNavClick('contact')}
            className="flex items-center space-x-3 px-6 py-3 border border-stone-300 rounded-full text-sm font-medium tracking-wider text-stone-800 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all duration-300 focus:outline-none cursor-pointer group"
          >
            <span>Get In Touch</span>
            <div className="w-6 h-6 rounded-full bg-stone-900 text-white flex items-center justify-center group-hover:bg-white group-hover:text-stone-900 transition-colors">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-stone-800 hover:text-stone-900 focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden w-full overflow-hidden bg-[#FAF8F4] border-b border-stone-200"
          >
            <div className="flex flex-col space-y-4 px-4 py-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-2 text-base font-medium tracking-wider border-b border-transparent ${
                    activeSection === item.id ? 'text-stone-900 font-semibold' : 'text-stone-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('contact')}
                className="flex items-center justify-between w-full px-5 py-3 mt-2 bg-stone-900 text-white rounded-full text-sm font-medium tracking-wider transition-all"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
