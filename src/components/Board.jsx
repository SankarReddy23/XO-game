function Board({ board, currentPlayer, onTileClick, winningLine, disabled }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 shadow-soft ring-1 ring-white/5">
      <div className="mb-5 flex items-center justify-between gap-4 rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Next mark</p>
          <p className="mt-2 text-xl font-semibold text-white">{currentPlayer}</p>
        </div>
        <p className="rounded-full bg-slate-800 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
          {disabled ? 'Waiting...' : 'Ready to play'}
        </p>
      </div>

      <div className="grid h-full grid-cols-3 gap-3 rounded-[1.75rem] bg-slate-900/80 p-3 sm:p-4">
        {board.map((value, index) => {
          const isWinningCell = winningLine.includes(index);
          return (
            <button
              key={index}
              type="button"
              role="gridcell"
              aria-label={`Square ${index + 1} ${value === ' ' ? 'empty' : value}`}
              disabled={value !== ' ' || disabled}
              onClick={() => onTileClick(index)}
              className={`group aspect-square w-full rounded-3xl border border-white/10 bg-slate-950/90 text-4xl font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/60 hover:-translate-y-0.5 hover:bg-slate-800 ${value === 'X' ? 'text-cyan-300' : value === 'O' ? 'text-violet-300' : 'text-slate-500'} ${isWinningCell ? 'animate-pop border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_0_3px_rgba(34,211,238,0.12)]' : ''}`}
            >
              {value}
            </button>
          );
        })}
      </div>

      {winningLine.length > 0 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="absolute h-1 w-3/4 rounded-full bg-cyan-400/30 blur-xl" />
        </div>
      )}
    </div>
  );
}

Board.defaultProps = {
  disabled: false
};

export default Board;
