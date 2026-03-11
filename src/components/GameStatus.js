import React from 'react';

const GameStatus = ({ game, onNewGame }) => {
  const turn = game.turn() === 'w' ? 'White' : 'Black';
  const isCheck = game.isCheck();
  const isCheckmate = game.isCheckmate();
  const isStalemate = game.isStalemate();
  const isDraw = game.isDraw();
  const isGameOver = game.isGameOver();

  let statusText = `${turn}'s Turn`;
  let statusColor = 'text-white/80';
  let statusBg = '';

  if (isCheckmate) {
    const winner = game.turn() === 'w' ? 'Black' : 'White';
    statusText = `Checkmate! ${winner} Wins!`;
    statusColor = 'text-yellow-300';
    statusBg = 'bg-yellow-500/10 border-yellow-500/30';
  } else if (isStalemate) {
    statusText = 'Stalemate — Draw';
    statusColor = 'text-blue-300';
    statusBg = 'bg-blue-500/10 border-blue-500/30';
  } else if (isDraw) {
    statusText = 'Draw';
    statusColor = 'text-blue-300';
    statusBg = 'bg-blue-500/10 border-blue-500/30';
  } else if (isCheck) {
    statusText = `${turn} is in Check!`;
    statusColor = 'text-red-400';
    statusBg = 'bg-red-500/10 border-red-500/30';
  }

  return (
    <div className="bg-surface-card rounded-xl p-4 shadow-lg border border-white/5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-lg font-semibold text-white/90">
          Game Status
        </h3>
        <button
          onClick={onNewGame}
          className="px-4 py-1.5 bg-surface-accent hover:bg-blue-700 text-white/90 text-sm font-medium rounded-lg transition-colors duration-200 border border-white/10 hover:border-white/20"
        >
          New Game
        </button>
      </div>

      <div className={`rounded-lg p-3 border ${statusBg || 'border-white/5'} transition-all duration-300`}>
        <p className={`text-center text-lg font-semibold ${statusColor} transition-colors duration-300`}>
          {statusText}
        </p>
      </div>

      {!isGameOver && (
        <div className="flex items-center justify-center gap-3 mt-3">
          <div className={`w-4 h-4 rounded-full border-2 ${
            turn === 'White'
              ? 'bg-white border-white/50 shadow-[0_0_8px_rgba(255,255,255,0.3)]'
              : 'bg-gray-800 border-gray-500'
          } transition-all duration-300`} />
          <span className="text-white/50 text-sm">vs</span>
          <div className={`w-4 h-4 rounded-full border-2 ${
            turn === 'Black'
              ? 'bg-gray-800 border-gray-400 shadow-[0_0_8px_rgba(100,100,100,0.3)]'
              : 'bg-gray-800 border-gray-700'
          } transition-all duration-300`} />
        </div>
      )}
    </div>
  );
};

export default GameStatus;
