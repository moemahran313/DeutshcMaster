
import React, { useState } from 'react';
import { VocabItem } from '../types';
import { generateSpeech } from '../services/geminiService';
import { playPcmAudio } from '../utils/audioUtils';

interface LearningPhaseProps {
  item: VocabItem;
  index: number;
  total: number;
  onNext: () => void;
}

const LearningPhase: React.FC<LearningPhaseProps> = ({ item, index, total, onNext }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleNext = () => {
    setShowDetails(false);
    onNext();
  };

  const handlePlayAudio = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) return;
    
    setIsPlaying(true);
    try {
      const audioData = await generateSpeech(item.word);
      if (audioData) {
        await playPcmAudio(audioData);
      }
    } catch (err) {
      console.error("Audio playback failed", err);
    } finally {
      setIsPlaying(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex justify-between items-center px-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Phase 1: Encoding ({index + 1}/{total})
        </span>
        <div className="flex gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 w-4 rounded-full ${i <= index ? 'bg-black' : 'bg-slate-200'}`}
            ></div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center">
        <div className="space-y-2 mb-10 relative">
          <div className="flex items-center justify-center gap-4">
            <h2 className="text-6xl font-black text-slate-900 tracking-tight">{item.word}</h2>
            <button 
              onClick={handlePlayAudio}
              disabled={isPlaying}
              className={`p-3 rounded-full transition-all ${isPlaying ? 'bg-slate-100 text-slate-400' : 'bg-slate-50 text-black hover:bg-slate-200 active:scale-90'}`}
              title="Listen to pronunciation"
            >
              {isPlaying ? (
                <div className="w-6 h-6 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
              ) : (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.5 4.06c-.51-.12-1.04.18-1.22.68L8.72 10H5c-.55 0-1 .45-1 1v2c0 .55.45 1 1 1h3.72l3.56 5.26c.18.5.71.8 1.22.68.51-.12.87-.59.87-1.12V5.18c0-.53-.36-1-0.87-1.12zM18 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM15.5 3.2v1.54c2.58.82 4.5 3.25 4.5 6.1s-1.92 5.28-4.5 6.1v1.54c3.42-.9 6-4.01 6-7.64s-2.58-6.74-6-7.64z"/>
                </svg>
              )}
            </button>
          </div>
          <p className="text-xl font-medium text-slate-400 italic">[{item.pronunciation}]</p>
        </div>

        <div className="w-full bg-slate-50 rounded-3xl p-8 border border-dashed border-slate-300 relative group overflow-hidden">
          {!showDetails ? (
            <div className="py-12 flex flex-col items-center gap-4 cursor-pointer" onClick={() => setShowDetails(true)}>
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center animate-bounce">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
              </div>
              <p className="font-bold text-slate-600">Click to reveal the absurd mnemonic!</p>
            </div>
          ) : (
            <div className="space-y-6 animate-in zoom-in-95 duration-300">
              <div>
                <span className="text-xs font-bold bg-black text-white px-2 py-1 rounded uppercase mb-2 inline-block">Meaning</span>
                <p className="text-4xl font-extrabold text-blue-600">{item.meaning}</p>
              </div>
              
              <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 text-left">
                <h4 className="font-bold text-yellow-800 text-lg mb-2">🧠 The Absurd Image:</h4>
                <p className="text-slate-800 leading-relaxed text-lg">
                  {item.mnemonic}
                </p>
              </div>

              <div className="text-left bg-blue-50 p-4 rounded-xl border border-blue-100">
                <h4 className="font-bold text-blue-800 text-sm mb-1 uppercase tracking-tight">Mini Context:</h4>
                <p className="text-blue-700 italic text-sm">{item.scene}</p>
              </div>
            </div>
          )}
        </div>

        {showDetails && (
          <button 
            onClick={handleNext}
            className="mt-10 w-full py-5 bg-black text-white rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-black/10"
          >
            I've Visualized It! →
          </button>
        )}
      </div>
      
      <p className="text-center text-slate-400 text-sm">
        Pro tip: Close your eyes for 3 seconds and see the image moving.
      </p>
    </div>
  );
};

export default LearningPhase;
