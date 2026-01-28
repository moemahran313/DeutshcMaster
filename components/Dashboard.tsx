
import React from 'react';
import { GameState } from '../types';

interface DashboardProps {
  state: GameState;
  onStart: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onStart }) => {
  const progressPercent = Math.min(100, (state.completedToday / state.dailyGoal) * 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold mb-2">Guten Tag! Ready to encode?</h2>
          <p className="text-slate-500 mb-8 max-w-md">Today's goal: Learn 50 new words using absurd imagery and active recall.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Words Learned</p>
              <p className="text-2xl font-bold">{state.completedToday} / {state.dailyGoal}</p>
              <div className="mt-3 h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-black transition-all duration-1000" 
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Round</p>
              <p className="text-2xl font-bold">Round {state.round}</p>
              <p className="text-xs text-slate-400 mt-2 italic">~10-15 mins per round</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">XP Points</p>
              <p className="text-2xl font-bold text-blue-600">{state.points}</p>
              <p className="text-xs text-slate-400 mt-2">Level Up at 1,000 XP</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-black text-white rounded-3xl p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform cursor-pointer group" onClick={onStart}>
          <div>
            <span className="bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase mb-4 inline-block">Recommended</span>
            <h3 className="text-2xl font-bold mb-2">Start Training Round</h3>
            <p className="text-slate-400 text-sm">Targeting 10-20 fresh words with high-intensity mnemonics.</p>
          </div>
          <button className="mt-8 bg-white text-black px-6 py-3 rounded-xl font-bold group-hover:bg-yellow-400 transition-colors self-start">
            Launch Session →
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 opacity-50 cursor-not-allowed">
          <div>
            <h3 className="text-2xl font-bold mb-2">Spaced Review</h3>
            <p className="text-slate-500 text-sm">Coming soon: Master words you learned 1, 3, and 7 days ago.</p>
          </div>
          <div className="mt-8 flex gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border border-slate-200"></div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
        <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Psychology Tip
        </h4>
        <p className="text-sm text-blue-700">
          The "Keyword Method" is scientifically proven to double your retention. Your brain prioritizes <strong>exaggerated, humorous, and bizarre</strong> visuals over boring literal facts.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
