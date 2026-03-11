import React from 'react';

const PIECE_UNICODE = {
  wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
  bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟',
};

const Piece = ({ piece }) => {
  if (!piece) return null;

  const color = piece.color === 'w' ? 'w' : 'b';
  const type = piece.type.toUpperCase();
  const key = `${color}${type}`;
  const symbol = PIECE_UNICODE[key];

  return (
    <span
      className={`text-4xl md:text-5xl select-none drop-shadow-md transition-transform duration-150 ${
        piece.color === 'w'
          ? 'text-white [text-shadow:_0_1px_3px_rgba(0,0,0,0.6)]'
          : 'text-gray-900 [text-shadow:_0_1px_2px_rgba(255,255,255,0.3)]'
      }`}
      style={{ lineHeight: 1 }}
    >
      {symbol}
    </span>
  );
};

export default Piece;
