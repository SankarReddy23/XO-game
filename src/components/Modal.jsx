function Modal({ winner, onRestart }) {
  const message = winner === 'draw' ? "It's a draw!" : `Player ${winner} wins!`;
  const description = winner === 'draw' ? 'Great match — try again or switch difficulty.' : `Nice work. ${winner} completed the winning line.`;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 px-4 py-10 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-[2rem] border border-white/10 bg-slate-900/95 p-8 text-center shadow-soft">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10 text-4xl text-cyan-300 shadow-glow">
          {winner === 'draw' ? '🤝' : '🏆'}
        </div>
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Round complete</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">{message}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
        <button
          type="button"
          onClick={onRestart}
          className="mt-8 inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300/60"
        >
          Start new round
        </button>
      </div>
    </div>
  );
}

export default Modal;
