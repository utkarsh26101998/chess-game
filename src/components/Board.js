import React from 'react';
import Square from './Square';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const Board = ({ game, selectedSquare, legalMoves, lastMove, onSquareClick }) => {
  const board = game.board();

  return (
    <div className="inline-block rounded-lg overflow-hidden shadow-2xl border-2 border-surface-accent">
      <div className="grid grid-cols-8 w-[320px] h-[320px] md:w-[480px] md:h-[480px] lg:w-[560px] lg:h-[560px]">
        {RANKS.map((rank, rankIdx) =>
          FILES.map((file, fileIdx) => {
            const square = `${file}${rank}`;
            const piece = board[rankIdx][fileIdx];
            const isLight = (rankIdx + fileIdx) % 2 === 0;
            const isSelected = selectedSquare === square;
            const isLegalMove = legalMoves.includes(square);
            const isLastMove = lastMove && (lastMove.from === square || lastMove.to === square);

            let label = null;
            if (rankIdx === 7) {
              label = { type: 'file', value: file };
            }
            if (fileIdx === 0) {
              label = { type: 'rank', value: rank };
            }

            return (
              <Square
                key={square}
                piece={piece}
                isLight={isLight}
                isSelected={isSelected}
                isLegalMove={isLegalMove}
                isLastMove={isLastMove}
                onClick={() => onSquareClick(square)}
                label={label}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default Board;
