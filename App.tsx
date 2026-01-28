
import React, { useState, useEffect, useCallback } from 'react';
import { GamePhase, GameState, VocabItem } from './types';
import { generateVocabBatch } from './services/geminiService';
import Dashboard from './components/Dashboard';
import LearningPhase from './components/LearningPhase';
import RecallPhase from './components/RecallPhase';
import BossBattle from './components/BossBattle';
import RoundComplete from './components/RoundComplete';

const INITIAL_STATE: GameState = {
  currentPhase: GamePhase.DASHBOARD,
  currentBatch: [],
  currentIndex: 0,
  points: 0,
  streak: 0,
  round: 1,
  dailyGoal: 50,
  completedToday: 0
};

const CATEGORIES = ['Food 🍞', 'Travel ✈️', 'Emotions 😄', 'Everyday Objects 🏠', 'Verbs (Actions) 🏃', 'Adjectives ✨'];

const App: React.FC = () => {
  const [state, setState] = useState<GameState>(INITIAL_STATE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startRound = async () => {
    setLoading(true);
    setError(null);
    try {
      const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
      const batch = await generateVocabBatch(category, 5); // 5 for demo, usually 10-20
      setState(prev => ({
        ...prev,
        currentBatch: batch,
        currentIndex: 0,
        currentPhase: GamePhase.LEARN
      }));
    } catch (err) {
      setError("Failed to fetch vocabulary. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    setState(prev => {
      const isLastWord = prev.currentIndex === prev.currentBatch.length - 1;

      if (prev.currentPhase === GamePhase.LEARN) {
        if (isLastWord) {
          return { ...prev, currentPhase: GamePhase.RECALL, currentIndex: 0 };
        }
        return { ...prev, currentIndex: prev.currentIndex + 1 };
      }

      if (prev.currentPhase === GamePhase.RECALL) {
        if (isLastWord) {
          return { ...prev, currentPhase: GamePhase.BOSS_BATTLE, currentIndex: 0 };
        }
        return { ...prev, currentIndex: prev.currentIndex + 1 };
      }

      return prev;
    });
  };

  const handleRecallSuccess = (pointsGained: number) => {
    setState(prev => ({
      ...prev,
      points: prev.points + pointsGained,
      streak: prev.streak + 1
    }));
    nextStep();
  };

  const handleRecallFailure = () => {
    setState(prev => ({
      ...prev,
      streak: 0
    }));
    // Re-queue the word at the end of the batch for reinforcement
    setState(prev => {
        const failedWord = prev.currentBatch[prev.currentIndex];
        const newBatch = [...prev.currentBatch, failedWord];
        return { ...prev, currentBatch: newBatch };
    });
    nextStep();
  };

  const finishRound = () => {
    setState(prev => ({
      ...prev,
      completedToday: prev.completedToday + prev.currentBatch.length,
      currentPhase: GamePhase.ROUND_COMPLETE,
      round: prev.round + 1
    }));
  };

  const goToDashboard = () => {
    setState(prev => ({ ...prev, currentPhase: GamePhase.DASHBOARD }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-yellow-200">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 px-4 py-3">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2" onClick={goToDashboard}>
            <div className="w-8 h-8 bg-black rounded flex items-center justify-center font-bold text-white text-xs">DE</div>
            <h1 className="text-xl font-bold tracking-tight">DeutschMnemonic</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm font-medium">
              <span className="text-slate-400">🔥 Streak:</span> <span className="text-orange-500">{state.streak}</span>
            </div>
            <div className="text-sm font-medium">
              <span className="text-slate-400">💎 Points:</span> <span className="text-blue-600">{state.points}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-slate-200 border-t-black rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-500 font-medium italic animate-pulse">Brainwashing your brain with German mnemonics...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-700 p-6 rounded-2xl border border-red-100 text-center">
            <p className="font-bold mb-2">Oops!</p>
            <p>{error}</p>
            <button 
              onClick={startRound}
              className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {state.currentPhase === GamePhase.DASHBOARD && (
              <Dashboard 
                state={state} 
                onStart={startRound} 
              />
            )}
            
            {state.currentPhase === GamePhase.LEARN && (
              <LearningPhase 
                item={state.currentBatch[state.currentIndex]} 
                index={state.currentIndex}
                total={state.currentBatch.length}
                onNext={nextStep}
              />
            )}

            {state.currentPhase === GamePhase.RECALL && (
              <RecallPhase 
                item={state.currentBatch[state.currentIndex]} 
                index={state.currentIndex}
                total={state.currentBatch.length}
                onSuccess={handleRecallSuccess}
                onFailure={handleRecallFailure}
              />
            )}

            {state.currentPhase === GamePhase.BOSS_BATTLE && (
              <BossBattle 
                batch={state.currentBatch} 
                onFinish={finishRound} 
              />
            )}

            {state.currentPhase === GamePhase.ROUND_COMPLETE && (
              <RoundComplete 
                points={state.points}
                wordsCount={state.currentBatch.length}
                onContinue={goToDashboard}
              />
            )}
          </>
        )}
      </main>

      <footer className="text-center py-8 text-slate-400 text-xs">
        Built with Scientific Mnemonics & Gemini API • 2024
      </footer>
    </div>
  );
};

export default App;
