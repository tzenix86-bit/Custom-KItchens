import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface FloatingCardProps {
  title: string;
  icon: ReactNode;
  positionClass: string;
  delay?: number;
  onClick: () => void;
}

export default function FloatingCard({ title, icon, positionClass, delay = 0, onClick }: FloatingCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 25 }}
      animate={{ 
        opacity: 1, 
        y: [0, -8, 0],
      }}
      transition={{
        opacity: { duration: 0.9, delay },
        y: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.4
        }
      }}
      whileHover={{ 
        scale: 1.06, 
        boxShadow: "0 25px 50px -12px rgba(115, 95, 75, 0.18), inset 0 2px 4px rgba(255, 255, 255, 0.85)",
        borderColor: "rgba(255, 255, 255, 0.95)"
      }}
      whileTap={{ scale: 0.96 }}
      className={`absolute z-20 flex flex-col items-center justify-center p-3 md:p-4 rounded-[26px] md:rounded-[36px] text-center cursor-pointer select-none transition-all duration-500 w-22 h-22 md:w-28 md:h-28 focus:outline-none ${positionClass} bg-white/30 backdrop-blur-[16px] border border-white/60 shadow-[0_12px_28px_rgba(140,125,104,0.08),inset_0_1px_2px_rgba(255,255,255,0.6)]`}
    >
      {/* Gloss reflection shine overlay */}
      <div className="absolute inset-0 rounded-[26px] md:rounded-[36px] bg-gradient-to-tr from-transparent via-white/5 to-white/30 pointer-events-none" />
      
      {/* Icon Area */}
      <div className="text-[#897960] mb-0.5 md:mb-1 w-7 h-7 md:w-9 md:h-9 flex items-center justify-center rounded-lg">
        {icon}
      </div>
      
      {/* Text Label */}
      <span className="text-[8px] md:text-[11px] font-sans font-semibold tracking-wider text-stone-750 font-medium leading-tight">
        {title}
      </span>
    </motion.button>
  );
}
