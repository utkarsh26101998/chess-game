import React, { useEffect, useRef } from 'react';

const MoveHistory = ({ history }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const movePairs = [];
  for (let i = 0; i < history.length; i += 2) {
    movePairs.push({
      number: Math.floor(i / 2) + 1,
      white: history[i],
      black: history[i + 1] || null,
    });
  }

  return (
    <div className="bg-surface-card rounded-xl p-4 shadow-lg border border-white/5">
      <h3 className="font-display text-lg font-semibold text-white/90 mb-3">
        Move History
      </h3>
      <div
        ref={scrollRef}
        className="max-h-[280px] lg:max-h-[360px] overflow-y-auto pr-1 scrollbar-thin"
      >
        {movePairs.length === 0 ? (
          <p className="text-white/30 text-sm italic">No moves yet...</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white/40 text-xs uppercase tracking-wider">
                <th className="text-left pb-2 w-8">#</th>
                <th className="text-left pb-2">White</th>
                <th className="text-left pb-2">Black</th>
              </tr>
            </thead>
            <tbody>
              {movePairs.map((pair) => (
                <tr
                  key={pair.number}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="text-white/30 py-0.5 pr-2">{pair.number}.</td>
                  <td className="text-white/80 py-0.5 font-mono">
                    {pair.white?.san || ''}
                  </td>
                  <td className="text-white/80 py-0.5 font-mono">
                    {pair.black?.san || ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default MoveHistory;
