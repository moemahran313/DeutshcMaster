
import React, { useState } from 'react';
import { VocabItem } from '../types';
import { generateSpeech } from '../services/geminiService';
import { playPcmAudio } from '../utils/audioUtils';

interface RecallPhaseProps {
  item: VocabItem;
  index: number;
  total: number;
  onSuccess: (points: number) => void;
  onFailure: () => void;
}

const RecallPhase: React.FC<RecallPhaseProps> = ({ item, index, total, onSuccess, onFailure }) => {
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [feedback, setFeedback] = useState<'NONE' | 'SUCCESS' | 'FAILURE'>('NONE');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = userInput.trim().toLowerCase();
    const cleanTarget = item.meaning.trim().toLowerCase();
    
    if (cleanTarget.includes(cleanInput) && cleanInput.length >= 2) {
      setFeedback('SUCCESS');
      setTimeout(() => {
        onSuccess(showHint ? 50 : 100);
        resetState();
      }, 1200);
    } else {
      setFeedback('FAILURE');
      setIsError(true);
      setTimeout(() => {
        setIsError(false);
        onFailure();
        resetState();
      }, 1500);
    }
  };

  const handlePlayAudio = async () => {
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

  const resetState = () => {
    setUserInput('');
    setShowHint(false);
    setFeedback('NONE');
  };

  return (
    <div className="max-w-xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center px-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Phase 2: Active Recall ({index + 1}/{total})
        </span>
        <div className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">
          No Hints = 2x Points!
        </div>
      </div>

      <div className={`bg-white rounded-[2.5rem] p-10 border-2 transition-all duration-300 ${
        feedback === 'SUCCESS' ? 'border-green-500 bg-green-50 shadow-green-100' :
        feedback === 'FAILURE' ? 'border-red-500 bg-red-50 shadow-red-100' :
        'border-slate-100 shadow-xl'
      }`}>
        <div className="text-center space-y-4 mb-10">
          <div className="flex items-center justify-center gap-4">
            <h2 className="text-5xl font-black text-slate-900">{item.word}</h2>
            <button 
              onClick={handlePlayAudio}
              disabled={isPlaying}
              className={`p-2 rounded-full transition-all ${isPlaying ? 'bg-slate-100' : 'bg-slate-50 hover:bg-slate-200'}`}
            >
               {isPlaying ? (
                <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.5 4.06c-.51-.12-1.04.18-1.22.68L8.72 10H5c-.55 0-1 .45-1 1v2c0 .55.45 1 1 1h3.72l3.56 5.26c.18.5.71.8 1.22.68.51-.12.87-.59.87-1.12V5.18c0-.53-.36-1-0.87-1.12z"/>
                </svg>
              )}
            </button>
          </div>
          <p className="text-slate-500 font-medium">What is the English meaning?</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input 
              autoFocus
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type meaning here..."
              className={`w-full py-5 px-6 rounded-2xl text-center text-2xl font-bold border-2 transition-all outline-none ${
                isError ? 'border-red-400 animate-shake' : 'border-slate-200 focus:border-black'
              }`}
            />
          </div>

          <div className="flex gap-4">
            {!showHint && (
              <button 
                type="button"
                onClick={() => setShowHint(true)}
                className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors"
              >
                Recall Mnemonic?
              </button>
            )}
            <button 
              type="submit"
              className="flex-[2] py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg shadow-black/10"
            >
              Check Recall
            </button>
          </div>

          {showHint && (
             <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-sm italic text-yellow-900 animate-in slide-in-from-top-2">
                <strong>HINT:</strong> {item.mnemonic}
             </div>
          )}
        </form>

        {feedback === 'SUCCESS' && (
          <div className="mt-8 text-center text-green-600 font-bold text-xl animate-bounce">
            Richtig! ✨ +{showHint ? 50 : 100} XP
          </div>
        )}

        {feedback === 'FAILURE' && (
          <div className="mt-8 text-center text-red-600 font-bold text-xl">
            Incorrect! Let's try again later.
            <div className="text-sm font-medium opacity-70">The meaning was "{item.meaning}"</div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default RecallPhase;
