import React, { useState, useCallback, useMemo } from 'react';
import { Chess } from 'chess.js';
import './App.css';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import MoveHistory from './components/MoveHistory';
import CapturedPieces from './components/CapturedPieces';
import PromotionModal from './components/PromotionModal';

function App() {
  const [game, setGame] = useState(new Chess());
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [lastMove, setLastMove] = useState(null);
  const [pendingPromotion, setPendingPromotion] = useState(null);

  const history = useMemo(() => game.history({ verbose: true }), [game]);

  const legalMoves = useMemo(() => {
    if (!selectedSquare) return [];
    return game
      .moves({ square: selectedSquare, verbose: true })
      .map((m) => m.to);
  }, [game, selectedSquare]);

  const makeMove = useCallback(
    (from, to, promotion) => {
      const gameCopy = new Chess(game.fen());
      const move = gameCopy.move({ from, to, promotion: promotion || undefined });
      if (move) {
        setGame(gameCopy);
        setLastMove({ from, to });
        setSelectedSquare(null);
        return true;
      }
      return false;
    },
    [game]
  );

  const handleSquareClick = useCallback(
    (square) => {
      if (game.isGameOver()) return;

      if (selectedSquare) {
        if (selectedSquare === square) {
          setSelectedSquare(null);
          return;
        }

        // Check if this is a promotion move
        const moves = game.moves({ square: selectedSquare, verbose: true });
        const targetMove = moves.find((m) => m.to === square);

        if (targetMove && targetMove.promotion) {
          setPendingPromotion({ from: selectedSquare, to: square });
          return;
        }

        const moved = makeMove(selectedSquare, square);
        if (!moved) {
          // If the clicked square has a piece of the current player, select it
          const piece = game.get(square);
          if (piece && piece.color === game.turn()) {
            setSelectedSquare(square);
          } else {
            setSelectedSquare(null);
          }
        }
      } else {
        const piece = game.get(square);
        if (piece && piece.color === game.turn()) {
          setSelectedSquare(square);
        }
      }
    },
    [game, selectedSquare, makeMove]
  );

  const handlePromotion = useCallback(
    (pieceType) => {
      if (pendingPromotion) {
        makeMove(pendingPromotion.from, pendingPromotion.to, pieceType);
        setPendingPromotion(null);
      }
    },
    [pendingPromotion, makeMove]
  );

  const handleNewGame = useCallback(() => {
    setGame(new Chess());
    setSelectedSquare(null);
    setLastMove(null);
    setPendingPromotion(null);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-white">
      {/* Header */}
      <header className="py-4 md:py-6 text-center border-b border-white/5">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-white/90 tracking-tight">
          Chess
        </h1>
        <p className="text-white/30 text-sm mt-1">Two-player local game</p>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 lg:gap-8">
          {/* Board */}
          <div className="flex-shrink-0">
            <Board
              game={game}
              selectedSquare={selectedSquare}
              legalMoves={legalMoves}
              lastMove={lastMove}
              onSquareClick={handleSquareClick}
            />
          </div>

          {/* Side Panel */}
          <div className="w-full lg:w-72 xl:w-80 flex flex-col gap-4">
            <GameStatus game={game} onNewGame={handleNewGame} />
            <CapturedPieces history={history} />
            <MoveHistory history={history} />
          </div>
        </div>
      </main>

      {/* Promotion Modal */}
      {pendingPromotion && (
        <PromotionModal
          color={game.turn()}
          onSelect={handlePromotion}
        />
      )}
    </div>
  );
}

export default App;
