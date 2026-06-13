import React from 'react';
import { motion } from 'motion/react';
import { BlockData } from '../types';
import { GRID_WIDTH, GRID_HEIGHT } from '../constants';

interface BlockProps {
  block: BlockData;
  isSelected: boolean;
  onClick: () => void;
}

const COLORS = [
  'bg-slate-100',
  'bg-blue-100',
  'bg-indigo-100',
  'bg-violet-100',
  'bg-purple-100',
  'bg-fuchsia-100',
  'bg-pink-100',
  'bg-rose-100',
  'bg-orange-100',
];

const TEXT_COLORS = [
  'text-slate-600',
  'text-blue-600',
  'text-indigo-600',
  'text-violet-600',
  'text-purple-600',
  'text-fuchsia-600',
  'text-pink-600',
  'text-rose-600',
  'text-orange-600',
];

export const Block: React.FC<BlockProps> = ({ block, isSelected, onClick }) => {
  const colorIndex = (block.value - 1) % COLORS.length;
  
  return (
    <motion.div
      layout
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        x: `${block.x * (100 / GRID_WIDTH)}%`,
        y: `${(GRID_HEIGHT - 1 - block.y) * (100 / GRID_HEIGHT)}%`,
      }}
      exit={{ scale: 0, opacity: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 30,
        layout: { duration: 0.3 }
      }}
      className="absolute p-1 cursor-pointer select-none"
      style={{
        width: `${100 / GRID_WIDTH}%`,
        height: `${100 / GRID_HEIGHT}%`,
      }}
      onClick={onClick}
    >
      <div className={`
        w-full h-full rounded-xl border transition-all duration-200 flex items-center justify-center
        ${isSelected 
          ? 'bg-[#38BDF8] border-[#38BDF8] text-[#0F172A] shadow-[0_0_15px_rgba(56,189,248,0.4)] scale-105 z-10' 
          : 'bg-white/5 border-white/10 text-[#F8FAFC] hover:border-white/20'
        }
      `}>
        <span className="text-xl md:text-2xl font-bold font-sans">
          {block.value}
        </span>
      </div>
    </motion.div>
  );
};
