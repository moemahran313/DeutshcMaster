
import React from 'react';

interface RoundCompleteProps {
  points: number;
  wordsCount: number;
  onContinue: () => void;
}

const RoundComplete: React.FC<RoundCompleteProps> = ({ points, wordsCount, onContinue }) => {
  return (
    <div className="max-w-xl mx-auto bg-white rounded-[3rem] p-12 border border-slate-100 shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-500">
      <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mb-8 shadow-lg shadow-yellow-200">
        <svg className="w-12 h-12 text-black" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
      </div>

      <h2 className="text-4xl font-black text-slate-900 mb-4">Round Mastered!</h2>
      <p className="text-slate-500 mb-10 text-lg">You just encoded <strong>{wordsCount} new words</strong> into your long-term memory vault.</p>

      <div className="w-full grid grid-cols-2 gap-4 mb-10">
        <div className="bg-slate-50 rounded-2xl p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Session XP</p>
          <p className="text-3xl font-black">+{points}</p>
        </div>
        <div className="bg-slate-50 rounded-2xl p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">New Words</p>
          <p className="text-3xl font-black">{wordsCount}</p>
        </div>
      </div>

      <button 
        onClick={onContinue}
        className="w-full py-5 bg-black text-white rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all hover:scale-[1.02] shadow-xl shadow-black/10"
      >
        Continue to Dashboard
      </button>

      <p className="mt-6 text-sm text-slate-400 italic">
        "Repeat is the mother of all learning, but absurd mnemonics are the father of speed."
      </p>
    </div>
  );
};

export default RoundComplete;
