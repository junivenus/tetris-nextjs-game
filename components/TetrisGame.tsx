'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Tetromino } from '@/types/tetris';
import {
  createEmptyBoard,
  createRandomTetromino,
  isValidPosition,
  placePieceOnBoard,
  clearLines,
  rotatePiece,
  calculateScore
} from '@/utils/tetrisUtils';

const INITIAL_STATE: GameState = {
  board: createEmptyBoard(),
  currentPiece: null,
  nextPiece: null,
  score: 0,
  level: 1,
  linesCleared: 0,
  gameOver: false,
  isPaused: false
};

export default function TetrisGame() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [dropTime, setDropTime] = useState<number>(1000);

  const initializeGame = useCallback(() => {
    const currentPiece = createRandomTetromino();
    const nextPiece = createRandomTetromino();
    
    setGameState({
      ...INITIAL_STATE,
      currentPiece,
      nextPiece
    });
  }, []);

  const movePiece = useCallback((dx: number, dy: number) => {
    setGameState(prevState => {
      if (!prevState.currentPiece || prevState.gameOver || prevState.isPaused) {
        return prevState;
      }

      const newPosition = {
        x: prevState.currentPiece.position.x + dx,
        y: prevState.currentPiece.position.y + dy
      };

      if (isValidPosition(prevState.board, prevState.currentPiece, newPosition)) {
        return {
          ...prevState,
          currentPiece: {
            ...prevState.currentPiece,
            position: newPosition
          }
        };
      }

      return prevState;
    });
  }, []);

  const rotatePieceAction = useCallback(() => {
    setGameState(prevState => {
      if (!prevState.currentPiece || prevState.gameOver || prevState.isPaused) {
        return prevState;
      }

      const rotatedPiece = rotatePiece(prevState.currentPiece);

      if (isValidPosition(prevState.board, rotatedPiece, rotatedPiece.position)) {
        return {
          ...prevState,
          currentPiece: rotatedPiece
        };
      }

      return prevState;
    });
  }, []);

  const dropPiece = useCallback(() => {
    setGameState(prevState => {
      if (!prevState.currentPiece || prevState.gameOver || prevState.isPaused) {
        return prevState;
      }

      const newPosition = {
        x: prevState.currentPiece.position.x,
        y: prevState.currentPiece.position.y + 1
      };

      if (isValidPosition(prevState.board, prevState.currentPiece, newPosition)) {
        return {
          ...prevState,
          currentPiece: {
            ...prevState.currentPiece,
            position: newPosition
          }
        };
      } else {
        const newBoard = placePieceOnBoard(prevState.board, prevState.currentPiece);
        const { board: clearedBoard, linesCleared } = clearLines(newBoard);
        
        const newScore = prevState.score + calculateScore(linesCleared, prevState.level);
        const totalLinesCleared = prevState.linesCleared + linesCleared;
        const newLevel = Math.floor(totalLinesCleared / 10) + 1;

        const newPiece = prevState.nextPiece || createRandomTetromino();
        const nextPiece = createRandomTetromino();

        const gameOver = !isValidPosition(clearedBoard, newPiece, newPiece.position);

        return {
          ...prevState,
          board: clearedBoard,
          currentPiece: gameOver ? null : newPiece,
          nextPiece: gameOver ? null : nextPiece,
          score: newScore,
          level: newLevel,
          linesCleared: totalLinesCleared,
          gameOver
        };
      }
    });
  }, []);

  const hardDrop = useCallback(() => {
    setGameState(prevState => {
      if (!prevState.currentPiece || prevState.gameOver || prevState.isPaused) {
        return prevState;
      }

      let testPiece = { ...prevState.currentPiece };
      
      while (isValidPosition(prevState.board, testPiece, { x: testPiece.position.x, y: testPiece.position.y + 1 })) {
        testPiece.position.y += 1;
      }

      const newBoard = placePieceOnBoard(prevState.board, testPiece);
      const { board: clearedBoard, linesCleared } = clearLines(newBoard);
      
      const newScore = prevState.score + calculateScore(linesCleared, prevState.level);
      const totalLinesCleared = prevState.linesCleared + linesCleared;
      const newLevel = Math.floor(totalLinesCleared / 10) + 1;

      const newPiece = prevState.nextPiece || createRandomTetromino();
      const nextPiece = createRandomTetromino();

      const gameOver = !isValidPosition(clearedBoard, newPiece, newPiece.position);

      return {
        ...prevState,
        board: clearedBoard,
        currentPiece: gameOver ? null : newPiece,
        nextPiece: gameOver ? null : nextPiece,
        score: newScore,
        level: newLevel,
        linesCleared: totalLinesCleared,
        gameOver
      };
    });
  }, []);

  const togglePause = useCallback(() => {
    setGameState(prevState => ({
      ...prevState,
      isPaused: !prevState.isPaused
    }));
  }, []);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  useEffect(() => {
    setDropTime(Math.max(50, 1000 - (gameState.level - 1) * 100));
  }, [gameState.level]);

  useEffect(() => {
    if (gameState.gameOver || gameState.isPaused) return;

    const interval = setInterval(dropPiece, dropTime);
    return () => clearInterval(interval);
  }, [dropPiece, dropTime, gameState.gameOver, gameState.isPaused]);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (gameState.gameOver) return;

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          movePiece(-1, 0);
          break;
        case 'ArrowRight':
          event.preventDefault();
          movePiece(1, 0);
          break;
        case 'ArrowDown':
          event.preventDefault();
          movePiece(0, 1);
          break;
        case 'ArrowUp':
          event.preventDefault();
          rotatePieceAction();
          break;
        case ' ':
          event.preventDefault();
          hardDrop();
          break;
        case 'p':
        case 'P':
          event.preventDefault();
          togglePause();
          break;
        case 'r':
        case 'R':
          if (gameState.gameOver) {
            event.preventDefault();
            initializeGame();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState.gameOver, movePiece, rotatePieceAction, hardDrop, togglePause, initializeGame]);

  const renderBoard = () => {
    const boardWithPiece = gameState.currentPiece 
      ? placePieceOnBoard(gameState.board, gameState.currentPiece)
      : gameState.board;

    return boardWithPiece.map((row, y) => (
      <div key={y} className="flex">
        {row.map((cell, x) => (
          <div
            key={x}
            className={`w-8 h-8 border border-gray-400 ${
              cell ? `bg-${cell}-500` : 'bg-gray-900'
            }`}
            style={{
              backgroundColor: cell || '#1f2937'
            }}
          />
        ))}
      </div>
    ));
  };

  const renderNextPiece = () => {
    if (!gameState.nextPiece) return null;

    return gameState.nextPiece.shape.map((row, y) => (
      <div key={y} className="flex">
        {row.map((cell, x) => (
          <div
            key={x}
            className="w-6 h-6 border border-gray-400"
            style={{
              backgroundColor: cell !== '.' ? gameState.nextPiece?.color || '#1f2937' : '#1f2937'
            }}
          />
        ))}
      </div>
    ));
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-800 text-white p-4">
      <h1 className="text-4xl font-bold mb-4">テトリス</h1>
      
      <div className="flex gap-8">
        <div className="flex flex-col">
          <div className="border-4 border-gray-600 p-2 bg-gray-900">
            {renderBoard()}
          </div>
          
          {gameState.gameOver && (
            <div className="mt-4 text-center">
              <p className="text-2xl font-bold text-red-500 mb-2">ゲームオーバー</p>
              <p className="text-sm">Rキーでリスタート</p>
            </div>
          )}
          
          {gameState.isPaused && !gameState.gameOver && (
            <div className="mt-4 text-center">
              <p className="text-2xl font-bold text-yellow-500">一時停止中</p>
            </div>
          )}
        </div>
        
        <div className="flex flex-col gap-4">
          <div className="bg-gray-700 p-4 rounded">
            <h3 className="font-bold mb-2">次のピース</h3>
            <div className="flex flex-col">
              {renderNextPiece()}
            </div>
          </div>
          
          <div className="bg-gray-700 p-4 rounded">
            <div className="space-y-2">
              <p><span className="font-bold">スコア:</span> {gameState.score}</p>
              <p><span className="font-bold">レベル:</span> {gameState.level}</p>
              <p><span className="font-bold">ライン:</span> {gameState.linesCleared}</p>
            </div>
          </div>
          
          <div className="bg-gray-700 p-4 rounded text-sm">
            <h3 className="font-bold mb-2">操作方法</h3>
            <div className="space-y-1">
              <p>← → : 左右移動</p>
              <p>↓ : 下降</p>
              <p>↑ : 回転</p>
              <p>スペース : ハードドロップ</p>
              <p>P : 一時停止</p>
              <p>R : リスタート（ゲームオーバー時）</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}