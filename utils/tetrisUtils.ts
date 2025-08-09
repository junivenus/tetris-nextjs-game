import { Tetromino, TETROMINOES, BOARD_WIDTH, BOARD_HEIGHT, Position } from '@/types/tetris';

export function createEmptyBoard(): string[][] {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(''));
}

export function createRandomTetromino(): Tetromino {
  const randomIndex = Math.floor(Math.random() * TETROMINOES.length);
  const tetromino = TETROMINOES[randomIndex];
  
  return {
    shape: tetromino.shape[0],
    position: { x: Math.floor(BOARD_WIDTH / 2) - 2, y: 0 },
    color: tetromino.color,
    rotation: 0
  };
}

export function isValidPosition(
  board: string[][],
  piece: Tetromino,
  position: Position
): boolean {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x] !== '.') {
        const newX = position.x + x;
        const newY = position.y + y;
        
        if (
          newX < 0 ||
          newX >= BOARD_WIDTH ||
          newY >= BOARD_HEIGHT ||
          (newY >= 0 && board[newY][newX] !== '')
        ) {
          return false;
        }
      }
    }
  }
  return true;
}

export function placePieceOnBoard(board: string[][], piece: Tetromino): string[][] {
  const newBoard = board.map(row => [...row]);
  
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x] !== '.') {
        const boardY = piece.position.y + y;
        const boardX = piece.position.x + x;
        
        if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
          newBoard[boardY][boardX] = piece.color;
        }
      }
    }
  }
  
  return newBoard;
}

export function clearLines(board: string[][]): { board: string[][], linesCleared: number } {
  const linesToClear: number[] = [];
  
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    if (board[y].every(cell => cell !== '')) {
      linesToClear.push(y);
    }
  }
  
  let newBoard = [...board];
  
  for (const lineIndex of linesToClear) {
    newBoard.splice(lineIndex, 1);
    newBoard.unshift(Array(BOARD_WIDTH).fill(''));
  }
  
  return { board: newBoard, linesCleared: linesToClear.length };
}

export function rotatePiece(piece: Tetromino): Tetromino {
  const tetrominoType = TETROMINOES.find(t => t.color === piece.color);
  if (!tetrominoType) return piece;
  
  const rotations = tetrominoType.shape;
  const nextRotation = (piece.rotation + 1) % rotations.length;
  
  return {
    ...piece,
    shape: rotations[nextRotation],
    rotation: nextRotation
  };
}

export function calculateScore(linesCleared: number, level: number): number {
  const basePoints = [0, 40, 100, 300, 1200];
  return basePoints[linesCleared] * (level + 1);
}