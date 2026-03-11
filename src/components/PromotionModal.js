import React from 'react';

const PROMOTION_PIECES = [
  { type: 'q', white: '♕', black: '♛', name: 'Queen' },
  { type: 'r', white: '♖', black: '♜', name: 'Rook' },
  { type: 'b', white: '♗', black: '♝', name: 'Bishop' },
  { type: 'n', white: '♘', black: '♞', name: 'Knight' },
];

const PromotionModal = ({ color, onSelect }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-surface-card rounded-2xl p-6 shadow-2xl border border-white/10">
        <h3 className="font-display text-xl font-semibold text-white/90 text-center mb-4">
          Promote Pawn
        </h3>
        <div className="flex gap-3">
          {PROMOTION_PIECES.map((piece) => (
            <button
              key={piece.type}
              onClick={() => onSelect(piece.type)}
              className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-surface-accent hover:bg-blue-700 rounded-xl transition-all duration-200 border border-white/10 hover:border-white/30 hover:scale-110"
              title={piece.name}
            >
              <span className="text-4xl md:text-5xl">
                {color === 'w' ? piece.white : piece.black}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromotionModal;
