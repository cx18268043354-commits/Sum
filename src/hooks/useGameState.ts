import { useReducer, useEffect, useCallback, useRef } from 'react';
import { GameState, GameAction, BlockData, GameMode } from '../types';
import { GRID_WIDTH, GRID_HEIGHT, INITIAL_ROWS, TARGET_MIN, TARGET_MAX, TIME_MODE_DURATION } from '../constants';

const generateBlock = (x: number, y: number): BlockData => ({
  id: Math.random().toString(36).substring(2, 9),
  value: Math.floor(Math.random() * 9) + 1,
  x,
  y,
});

const generateRow = (y: number): BlockData[] => {
  return Array.from({ length: GRID_WIDTH }, (_, x) => generateBlock(x, y));
};

const getInitialBlocks = () => {
  let blocks: BlockData[] = [];
  for (let y = 0; y < INITIAL_ROWS; y++) {
    blocks = [...blocks, ...generateRow(y)];
  }
  return blocks;
};

const getRandomTarget = () => Math.floor(Math.random() * (TARGET_MAX - TARGET_MIN + 1)) + TARGET_MIN;

const initialState: GameState = {
  blocks: getInitialBlocks(),
  target: getRandomTarget(),
  score: 0,
  highScore: 0,
  gameOver: false,
  selectedIds: [],
  mode: 'classic',
  timeLeft: TIME_MODE_DURATION,
  nextRowProgress: 0,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_MODE':
      return { ...state, mode: action.mode };

    case 'RESET':
      return {
        ...initialState,
        mode: action.mode,
        highScore: action.highScore,
        blocks: getInitialBlocks(),
        target: getRandomTarget(),
      };

    case 'SELECT_BLOCK': {
      if (state.gameOver) return state;
      
      const isSelected = state.selectedIds.includes(action.id);
      let newSelectedIds: string[];
      
      if (isSelected) {
        newSelectedIds = state.selectedIds.filter(id => id !== action.id);
      } else {
        newSelectedIds = [...state.selectedIds, action.id];
      }

      const selectedBlocks = state.blocks.filter(b => newSelectedIds.includes(b.id));
      const currentSum = selectedBlocks.reduce((sum, b) => sum + b.value, 0);

      if (currentSum === state.target) {
        // Successful match logic will be triggered by an effect or immediate action
        // For simplicity, let's handle it in a separate action or here.
        // Let's do it here to avoid complex side effects for core logic.
        
        const remainingBlocks = state.blocks.filter(b => !newSelectedIds.includes(b.id));
        
        // Apply gravity: for each column, collapse the remaining blocks
        const collapsedBlocks: BlockData[] = [];
        for (let x = 0; x < GRID_WIDTH; x++) {
          const colBlocks = remainingBlocks
            .filter(b => b.x === x)
            .sort((a, b) => a.y - b.y);
          
          colBlocks.forEach((b, index) => {
            collapsedBlocks.push({ ...b, y: index });
          });
        }

        // Classic mode: adding target sum triggers row add
        let nextBlocks = collapsedBlocks;
        let nextGameOver = state.gameOver;
        if (state.mode === 'classic') {
          // Move up
          nextBlocks = nextBlocks.map(b => ({ ...b, y: b.y + 1 }));
          // Add new row at bottom
          nextBlocks = [...nextBlocks, ...generateRow(0)];
          // Check game over
          if (nextBlocks.some(b => b.y >= GRID_HEIGHT)) {
            nextGameOver = true;
          }
        }

        return {
          ...state,
          blocks: nextBlocks,
          score: state.score + state.target,
          target: getRandomTarget(),
          selectedIds: [],
          gameOver: nextGameOver,
          timeLeft: state.mode === 'time' ? TIME_MODE_DURATION : state.timeLeft,
        };
      }

      if (currentSum > state.target) {
        // Overstepped: reset selection
        return { ...state, selectedIds: [] };
      }

      return { ...state, selectedIds: newSelectedIds };
    }

    case 'ADD_ROW': {
      if (state.gameOver) return state;
      
      const movedBlocks = state.blocks.map(b => ({ ...b, y: b.y + 1 }));
      const newRow = generateRow(0);
      const nextBlocks = [...movedBlocks, ...newRow];
      
      const isGameOver = nextBlocks.some(b => b.y >= GRID_HEIGHT);
      
      return {
        ...state,
        blocks: nextBlocks,
        gameOver: isGameOver,
        timeLeft: TIME_MODE_DURATION,
        selectedIds: [], // Deselect on row add to prevent confusion
      };
    }

    case 'TICK': {
      if (state.gameOver || state.mode !== 'time') return state;
      
      const nextTime = state.timeLeft - action.delta;
      if (nextTime <= 0) {
        // Trigger row add
        const movedBlocks = state.blocks.map(b => ({ ...b, y: b.y + 1 }));
        const newRow = generateRow(0);
        const nextBlocks = [...movedBlocks, ...newRow];
        const isGameOver = nextBlocks.some(b => b.y >= GRID_HEIGHT);
        
        return {
          ...state,
          blocks: nextBlocks,
          gameOver: isGameOver,
          timeLeft: TIME_MODE_DURATION,
          selectedIds: [],
        };
      }
      
      return { ...state, timeLeft: nextTime };
    }

    case 'SYNC_HIGHSCORE':
      return { ...state, highScore: Math.max(state.highScore, action.score) };

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Persistence for high score
  useEffect(() => {
    const saved = localStorage.getItem('sumstack_highscore');
    if (saved) {
      dispatch({ type: 'SYNC_HIGHSCORE', score: parseInt(saved) });
    }
  }, []);

  useEffect(() => {
    if (state.score > state.highScore) {
      localStorage.setItem('sumstack_highscore', state.score.toString());
      dispatch({ type: 'SYNC_HIGHSCORE', score: state.score });
    }
  }, [state.score, state.highScore]);

  // Tick for time mode
  useEffect(() => {
    if (state.gameOver || state.mode !== 'time') return;
    
    const interval = setInterval(() => {
      dispatch({ type: 'TICK', delta: 0.1 });
    }, 100);
    
    return () => clearInterval(interval);
  }, [state.gameOver, state.mode]);

  return { state, dispatch };
}
