import React from 'react';
import Piece from './Piece';

const Square = ({ piece, isLight, isSelected, isLegalMove, isLastMove, onClick, label }) => {
  let bgColor = isLight ? 'bg-board-light' : 'bg-board-dark';

  if (isSelected) {
    bgColor = 'bg-yellow-400/70';
  } else if (isLastMove) {
    bgColor = isLight ? 'bg-yellow-300/50' : 'bg-yellow-600/40';
  }

  return (
    <div
      className={`relative flex items-center justify-center ${bgColor} cursor-pointer transition-colors duration-100 aspect-square`}
      onClick={onClick}
    >
      {label && (
        <span className={`absolute text-[10px] font-medium opacity-60 ${
          label.type === 'file' ? 'bottom-0.5 right-1' : 'top-0.5 left-1'
        } ${isLight ? 'text-board-dark' : 'text-board-light'}`}>
          {label.value}
        </span>
      )}

      {isLegalMove && !piece && (
        <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-black/20" />
      )}

      {isLegalMove && piece && (
        <div className="absolute inset-0 border-4 border-black/20 rounded-sm" />
      )}

      {piece && <Piece piece={piece} />}
    </div>
  );
};

export default Square;
