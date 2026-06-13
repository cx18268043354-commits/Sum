export type GameMode = 'classic' | 'time';

export interface BlockData {
  id: string;
  value: number;
  x: number;
  y: number;
  isRemoving?: boolean;
}

export interface GameState {
  blocks: BlockData[];
  target: number;
  score: number;
  highScore: number;
  gameOver: boolean;
  selectedIds: string[];
  mode: GameMode;
  timeLeft: number; // for time mode
  nextRowProgress: number; // 0 to 100
}

export type GameAction =
  | { type: 'SELECT_BLOCK'; id: string }
  | { type: 'ADD_ROW' }
  | { type: 'REMOVE_BLOCKS' }
  | { type: 'TICK'; delta: number }
  | { type: 'SYNC_HIGHSCORE'; score: number }
  | { type: 'RESET'; mode: GameMode; highScore: number }
  | { type: 'SET_MODE'; mode: GameMode };
