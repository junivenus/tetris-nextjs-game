export interface Position {
  x: number;
  y: number;
}

export interface TetrominoShape {
  shape: string[][];
  color: string;
}

export interface Tetromino {
  shape: string[][];
  position: Position;
  color: string;
  rotation: number;
}

export interface GameState {
  board: string[][];
  currentPiece: Tetromino | null;
  nextPiece: Tetromino | null;
  score: number;
  level: number;
  linesCleared: number;
  gameOver: boolean;
  isPaused: boolean;
}

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

export const TETROMINOES: TetrominoShape[] = [
  {
    shape: [
      ['....', '..T.', '.TTT', '....'].map(row => row.split(''))
    ],
    color: 'purple'
  },
  {
    shape: [
      ['....', '....', '.OO.', '.OO.'].map(row => row.split(''))
    ],
    color: 'yellow'
  },
  {
    shape: [
      ['....', '.I..', '.I..', '.I..', '.I..'].map(row => row.split('')),
      ['....', '....', 'IIII', '....', '....'].map(row => row.split(''))
    ],
    color: 'cyan'
  },
  {
    shape: [
      ['....', '.S..', '.SS.', '..S.'].map(row => row.split('')),
      ['....', '....', '.SS.', 'SS..'].map(row => row.split(''))
    ],
    color: 'green'
  },
  {
    shape: [
      ['....', '..Z.', '.ZZ.', '.Z..'].map(row => row.split('')),
      ['....', '....', 'ZZ..', '.ZZ.'].map(row => row.split(''))
    ],
    color: 'red'
  },
  {
    shape: [
      ['....', '.J..', '.J..', '.JJ.'].map(row => row.split('')),
      ['....', '....', 'J...', 'JJJ.'].map(row => row.split('')),
      ['....', 'JJ..', '.J..', '.J..'].map(row => row.split('')),
      ['....', '....', '.JJJ', '...J'].map(row => row.split(''))
    ],
    color: 'blue'
  },
  {
    shape: [
      ['....', '..L.', '..L.', '.LL.'].map(row => row.split('')),
      ['....', '....', '.LLL', '.L..'].map(row => row.split('')),
      ['....', 'LL..', '.L..', '.L..'].map(row => row.split('')),
      ['....', '....', '..L.', 'LLL.'].map(row => row.split(''))
    ],
    color: 'orange'
  }
];