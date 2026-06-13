import React from 'react';
import { motion } from 'motion/react';
import { Target, Trophy, Clock, Zap } from 'lucide-react';
import { GameMode } from '../types';

interface GameUIProps {
  score: number;
  highScore: number;
  target: number;
  currentSum: number;
  mode: GameMode;
  timeLeft: number;
}

export const GameUI: React.FC<GameUIProps> = ({
  score,
  highScore,
  target,
  currentSum,
  mode,
  timeLeft
}) => {
  const isOver = currentSum > target;
  const isCorrect = currentSum === target;

  return (
    <div className="w-full space-y-4 mb-6">
      {/* Stats Row */}
      <div className="flex justify-between items-center bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
            <Trophy size={18} />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400 leading-none mb-1">High Score</div>
            <div className="text-sm font-black text-slate-700">{highScore}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400 leading-none mb-1 text-right text-indigo-500">Score</div>
            <div className="text-xl font-black text-slate-800 text-right">{score}</div>
          </div>
          <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
            <Zap size={18} fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Target and Current Sum */}
      <div className="relative group">
        <div className="bg-white p-6 rounded-3xl shadow-xl border-b-4 border-slate-100 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-slate-400 font-bold text-sm uppercase tracking-wider">Target Sum</span>
            <div className="px-3 py-1 bg-rose-500 text-white rounded-full text-xs font-black animate-pulse">FIXED</div>
          </div>
          
          <div className="text-6xl md:text-7xl font-black text-slate-900 mb-6 flex items-center gap-4">
            <Target className="text-rose-500" size={48} />
            {target}
          </div>

          <div className="w-full flex items-center justify-center gap-4">
            <div className={`
              px-6 py-3 rounded-2xl font-black text-2xl transition-all duration-300
              ${isOver ? 'bg-rose-100 text-rose-500 scale-110' : 
                isCorrect ? 'bg-emerald-500 text-white ring-8 ring-emerald-500/20' : 
                'bg-slate-100 text-slate-400'}
            `}>
              {currentSum}
            </div>
            <div className="text-slate-300 font-bold">/</div>
            <div className="text-slate-500 font-black text-2xl">{target}</div>
          </div>

          {/* Time Mode Progress */}
          {mode === 'time' && (
            <div className="w-full mt-6 h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-indigo-500"
                initial={{ width: '100%' }}
                animate={{ width: `${(timeLeft / 15) * 100}%` }}
                transition={{ duration: 0.1, ease: 'linear' }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
