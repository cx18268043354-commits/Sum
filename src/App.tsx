/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useGameState } from './hooks/useGameState';
import { GameBoard } from './components/GameBoard';
import { GameUI } from './components/GameUI';
import { GameMode } from './types';
import { Trophy, HelpCircle, Settings2, PlayCircle } from 'lucide-react';

export default function App() {
  const { state, dispatch } = useGameState();
  const [showMenu, setShowMenu] = useState(true);

  // Selected sum calculation
  const currentSum = state.blocks
    .filter(b => state.selectedIds.includes(b.id))
    .reduce((sum, b) => sum + b.value, 0);

  // Confetti on match
  const lastScore = React.useRef(state.score);
  useEffect(() => {
    if (state.score > lastScore.current) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#f43f5e', '#10b981', '#fbbf24']
      });
    }
    lastScore.current = state.score;
  }, [state.score]);

  const handleStart = (mode: GameMode) => {
    dispatch({ type: 'RESET', mode, highScore: state.highScore });
    setShowMenu(false);
  };

  const onBlockClick = (id: string) => {
    dispatch({ type: 'SELECT_BLOCK', id });
  };

  if (showMenu) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-6 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] font-sans">
        <div className="max-w-md w-full bg-[#1E293B] rounded-[32px] p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border border-white/10 relative overflow-hidden">
          {/* Decorative Accents */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#38BDF8]/10 blur-3xl -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#FB7185]/10 blur-3xl -ml-16 -mb-16" />

          <div className="flex justify-center mb-8 relative">
            <div className="w-24 h-24 bg-[#38BDF8] rounded-3xl rotate-12 flex items-center justify-center shadow-lg shadow-[#38BDF8]/20">
              <Trophy size={48} className="text-[#0F172A] -rotate-12" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#FB7185] rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
              <span className="text-white font-black text-xl">∑</span>
            </div>
          </div>

          <h1 className="text-5xl font-black text-[#F8FAFC] text-center mb-2 tracking-tighter italic">SumStack</h1>
          <p className="text-[#94A3B8] text-center mb-10 font-medium">计算总和，在堆叠中生存。</p>

          <div className="space-y-4 relative">
            <button
              onClick={() => handleStart('classic')}
              className="w-full group relative bg-[#38BDF8] hover:bg-[#38BDF8]/90 text-[#0F172A] p-6 rounded-2xl flex items-center justify-between transition-all hover:-translate-y-1 shadow-xl shadow-[#38BDF8]/10 overflow-hidden"
            >
              <div className="text-left relative z-10">
                <div className="text-xl font-black flex items-center gap-2">
                  经典挑战 <PlayCircle size={18} />
                </div>
                <div className="text-[#0F172A]/60 text-xs font-bold uppercase tracking-widest mt-1">无尽生存模式</div>
              </div>
              <Settings2 className="opacity-0 group-hover:opacity-40 transition-opacity z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </button>

            <button
              onClick={() => handleStart('time')}
              className="w-full group relative bg-white/5 hover:bg-white/10 text-[#F8FAFC] p-6 rounded-2xl border border-white/10 flex items-center justify-between transition-all hover:-translate-y-1 shadow-lg"
            >
              <div className="text-left">
                <div className="text-xl font-black">计时竞赛</div>
                <div className="text-[#94A3B8] text-xs font-bold uppercase tracking-widest mt-1">倒计时挑战 (15秒)</div>
              </div>
              <HelpCircle className="text-white/20" />
            </button>
          </div>

          <div className="mt-12 flex justify-between items-center text-[#94A3B8] py-5 border-t border-white/5">
            <div className="text-xs font-bold flex flex-col uppercase tracking-tighter">
              <span>历史最高</span>
              <span className="text-[#F8FAFC] text-2xl font-black">{state.highScore || 0}</span>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-right leading-relaxed opacity-50">
              Bento 布局设计 <br/> 游戏版本 v1.1
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] p-6 flex items-center justify-center font-sans">
      <div className="w-full max-w-[1024px] h-[768px] grid grid-cols-[240px_1fr_240px] grid-rows-[140px_1fr_100px] gap-5 px-4">
        {/* Left Column: Stats */}
        <div className="bg-[#1E293B] rounded-[24px] border border-white/10 p-6 flex flex-col gap-6 row-span-2">
          <div className="border-b border-white/10 pb-4">
            <div className="text-[12px] text-[#94A3B8] uppercase tracking-wider mb-1">当前得分</div>
            <div className="text-3xl font-bold font-mono text-[#F8FAFC]">{state.score.toLocaleString()}</div>
          </div>
          <div className="border-b border-white/10 pb-4">
            <div className="text-[12px] text-[#94A3B8] uppercase tracking-wider mb-1">最高得分</div>
            <div className="text-3xl font-bold font-mono text-[#F8FAFC]">{state.highScore.toLocaleString()}</div>
          </div>
          <div className="border-b border-white/10 pb-4">
            <div className="text-[12px] text-[#94A3B8] uppercase tracking-wider mb-1">当前关卡</div>
            <div className="text-3xl font-bold font-mono text-[#4ADE80]">级. {Math.floor(state.score / 500) + 1}</div>
          </div>
        </div>

        {/* Top Center: Target Box */}
        <div className="bg-[#1E293B] rounded-[24px] border-2 border-[#38BDF8] p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="text-[#38BDF8] text-[14px] uppercase tracking-[2px] font-bold mb-2">目标数值</div>
          <div className="text-7xl font-black text-[#F8FAFC]">{state.target}</div>
          {state.mode === 'time' && (
            <div className="absolute bottom-0 left-0 h-1 bg-[#4ADE80] transition-all duration-100" style={{ width: `${(state.timeLeft / 15) * 100}%` }} />
          )}
        </div>

        {/* Right Column: Mode info */}
        <div className="bg-[#1E293B] rounded-[24px] border border-white/10 p-6 flex flex-col gap-4 row-span-2 overflow-hidden">
          <div className="bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30 px-4 py-2 rounded-full text-sm font-bold text-center uppercase tracking-wider">
            {state.mode === 'classic' ? '经典模式 Classic' : '计时挑战 Time'}
          </div>
          
          <div className="flex flex-col gap-2 mt-4">
            <div className="text-[12px] text-[#94A3B8] uppercase font-bold">最近消除记录</div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center bg-black/20 p-3 rounded-xl text-[13px] border border-white/5">
                <span className="text-[#94A3B8]">8 + 9 + 7</span>
                <span className="text-[#4ADE80]">✓</span>
              </div>
              <div className="flex justify-between items-center bg-black/20 p-3 rounded-xl text-[13px] border border-white/5 opacity-80">
                <span className="text-[#94A3B8]">12 + 12</span>
                <span className="text-[#4ADE80]">✓</span>
              </div>
              <div className="flex justify-between items-center bg-black/20 p-3 rounded-xl text-[13px] border border-white/5 opacity-60">
                <span className="text-[#94A3B8]">5 + 5 + 10 + 4</span>
                <span className="text-[#4ADE80]">✓</span>
              </div>
            </div>
          </div>
          
          <div className="mt-auto pt-4 border-t border-white/10">
            <div className="text-[12px] text-[#94A3B8] uppercase mb-2 font-bold">堆积高度风险</div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#FB7185] transition-all duration-300" 
                style={{ width: `${(state.blocks.length / (6 * 10)) * 100}%` }} 
              />
            </div>
          </div>
        </div>

        {/* Center: Game Board */}
        <div className="bg-[#1E293B] rounded-[24px] border border-white/10 p-4">
          <GameBoard
            blocks={state.blocks}
            selectedIds={state.selectedIds}
            onBlockClick={onBlockClick}
            gameOver={state.gameOver}
          />
        </div>

        {/* Bottom Bar */}
        <div className="col-span-3 flex justify-between items-center px-2">
          <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-4 text-xl font-mono">
            <span className="text-[#94A3B8]">当前选中:</span>
            <span className="text-[#4ADE80] font-bold">{currentSum}</span>
            <span className="text-[#94A3B8] font-light">/</span>
            <span className="text-[#F8FAFC]">{state.target}</span>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setShowMenu(true)}
              className="px-8 py-3 bg-transparent border border-white/10 text-[#F8FAFC] rounded-xl font-bold hover:bg-white/5 transition-all uppercase text-sm"
            >
              退出游戏
            </button>
            <button
              onClick={() => dispatch({ type: 'RESET', mode: state.mode, highScore: state.highScore })}
              className="px-8 py-3 bg-[#38BDF8] text-[#0F172A] rounded-xl font-bold hover:bg-[#38BDF8]/90 transition-all uppercase text-sm"
            >
              重置关卡
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
