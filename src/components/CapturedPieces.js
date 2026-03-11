import React from 'react';

const PIECE_UNICODE = {
  q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
};

const PIECE_VALUES = { q: 9, r: 5, b: 3, n: 3, p: 1 };

const CapturedPieces = ({ history }) => {
  const captured = { w: [], b: [] };

  history.forEach((move) => {
    if (move.captured) {
      const capturedBy = move.color;
      const capturedColor = capturedBy === 'w' ? 'b' : 'w';
      captured[capturedColor].push(move.captured);
    }
  });

  const sortPieces = (pieces) =>
    pieces.sort((a, b) => (PIECE_VALUES[b] || 0) - (PIECE_VALUES[a] || 0));

  const whiteScore = captured.b.reduce((s, p) => s + (PIECE_VALUES[p] || 0), 0);
  const blackScore = captured.w.reduce((s, p) => s + (PIECE_VALUES[p] || 0), 0);
  const advantage = whiteScore - blackScore;

  return (
    <div className="bg-surface-card rounded-xl p-4 shadow-lg border border-white/5">
      <h3 className="font-display text-lg font-semibold text-white/90 mb-3">
        Captured Pieces
      </h3>
      <div className="space-y-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-white/40 uppercase tracking-wider">White captures</span>
            {advantage > 0 && (
              <span className="text-xs text-green-400 font-medium">+{advantage}</span>
            )}
          </div>
          <div className="flex flex-wrap gap-0.5 min-h-[28px]">
            {sortPieces(captured.b).map((p, i) => (
              <span key={i} className="text-xl text-white/70">
                {PIECE_UNICODE[p]}
              </span>
            ))}
          </div>
        </div>
        <div className="border-t border-white/10" />
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-white/40 uppercase tracking-wider">Black captures</span>
            {advantage < 0 && (
              <span className="text-xs text-green-400 font-medium">+{Math.abs(advantage)}</span>
            )}
          </div>
          <div className="flex flex-wrap gap-0.5 min-h-[28px]">
            {sortPieces(captured.w).map((p, i) => (
              <span key={i} className="text-xl text-gray-900 [text-shadow:_0_0_2px_rgba(255,255,255,0.5)]">
                {PIECE_UNICODE[p]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CapturedPieces;
