
export enum GamePhase {
  DASHBOARD = 'DASHBOARD',
  LEARN = 'LEARN',
  RECALL = 'RECALL',
  BOSS_BATTLE = 'BOSS_BATTLE',
  ROUND_COMPLETE = 'ROUND_COMPLETE'
}

export interface VocabItem {
  id: string;
  word: string;
  meaning: string;
  pronunciation: string;
  mnemonic: string;
  scene: string;
  category: string;
  mastery: number; // 0 to 1
  lastReviewed?: number;
}

export interface GameState {
  currentPhase: GamePhase;
  currentBatch: VocabItem[];
  currentIndex: number;
  points: number;
  streak: number;
  round: number;
  dailyGoal: number;
  completedToday: number;
}

export interface MnemonicResponse {
  vocabulary: VocabItem[];
}
