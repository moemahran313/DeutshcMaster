
import React, { useState, useEffect } from 'react';
import { VocabItem } from '../types';

interface BossBattleProps {
  batch: VocabItem[];
  onFinish: () => void;
}

const BossBattle: React.FC<BossBattleProps> = ({ batch, onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [isGameOver, setIsGameOver] = useState(false);
  const [shuffledBatch] = useState([...batch].sort(() => Math.random() - 0.5));

  useEffect(() => {
    if (timeLeft > 0 && !isGameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      // Speed round finished for this word
      handleNext();
    }
  }, [timeLeft, isGameOver]);

  const handleNext = () => {
    if (currentIdx < shuffledBatch.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setTimeLeft(5);
    } else {
      setIsGameOver(true);
      setTimeout(onFinish, 2000);
    }
  };

  const currentItem = shuffledBatch[currentIdx];

  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center space-y-12">
      <div className="relative">
        <div className="absolute inset-0 bg-red-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="relative bg-black text-white px-8 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] z-10">
          Memory Boss Battle
        </div>
      </div>

      {!isGameOver ? (
        <div className="space-y-8 animate-in zoom-in-90 duration-300">
          <div className="space-y-4">
            <h2 className="text-8xl font-black tracking-tighter text-slate-900">{currentItem.word}</h2>
            <p className="text-3xl font-bold text-red-500">Quick! Meaning?</p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="w-24 h-24 rounded-full border-8 border-slate-100 flex items-center justify-center text-4xl font-black relative overflow-hidden">
               <div 
                className="absolute inset-0 bg-red-500 origin-bottom transition-all duration-1000"
                style={{ height: `${(timeLeft / 5) * 100}%` }}
               ></div>
               <span className="relative z-10 text-white mix-blend-difference">{timeLeft}s</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
               {shuffledBatch.map((item, i) => (
                  <button 
                    key={item.id}
                    onClick={() => {
                      if (item.meaning === currentItem.meaning) handleNext();
                    }}
                    className="px-6 py-4 bg-white border-2 border-slate-200 rounded-2xl font-bold hover:border-black transition-all"
                  >
                    {item.meaning}
                  </button>
               ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in duration-1000">
          <h2 className="text-6xl font-black mb-4">VICTORY! 🏆</h2>
          <p className="text-slate-500 text-xl font-medium">Your neurons are firing perfectly.</p>
        </div>
      )}
    </div>
  );
};

export default BossBattle;
