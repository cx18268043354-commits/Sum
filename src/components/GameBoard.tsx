import React from 'react';
import { AnimatePresence } from 'motion/react';
import { Block } from './Block';
import { BlockData } from '../types';
import { GRID_WIDTH, GRID_HEIGHT } from '../constants';

interface GameBoardProps {
  blocks: BlockData[];
  selectedIds: string[];
  onBlockClick: (id: string) => void;
  gameOver: boolean;
}

export const GameBoard: React.FC<GameBoardProps> = ({ 
  blocks, 
  selectedIds, 
  onBlockClick,
  gameOver 
}) => {
  return (
    <div className="relative w-full h-full bg-[#0F172A]/50 rounded-2xl overflow-hidden shadow-inner border border-white/5">
      {/* Grid Lines Overlay */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-10 opacity-[0.05] pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={i} className="border border-white" />
        ))}
      </div>

      {/* Danger Zone Indicator at Top */}
      <div className="absolute top-0 left-0 w-full h-1 bg-[#FB7185]/40 blur-[1px]" />
      <div className="absolute top-0 left-0 w-full h-[15%] bg-gradient-to-b from-[#FB7185]/10 to-transparent pointer-events-none" />

      <div className="relative w-full h-full p-2">
        <AnimatePresence>
          {blocks.map((block) => (
            <Block
              key={block.id}
              block={block}
              isSelected={selectedIds.includes(block.id)}
              onClick={() => onBlockClick(block.id)}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Game Over Overlay */}
      {gameOver && (
        <div className="absolute inset-0 bg-[#0F172A]/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-10 text-center shadow-2xl animate-in zoom-in-95 duration-300">
            <h2 className="text-5xl font-black text-[#FB7185] mb-4 uppercase tracking-tighter">游戏结束</h2>
            <p className="text-[#94A3B8] mb-8 text-lg">数字堆积触顶了！</p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-[#38BDF8] hover:bg-[#38BDF8]/90 text-[#0F172A] font-bold py-4 px-12 rounded-xl shadow-lg shadow-[#38BDF8]/20 transition-all hover:scale-105 uppercase"
            >
              再试一次
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
