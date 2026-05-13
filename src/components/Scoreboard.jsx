function Scoreboard({ scores }) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft">
      <h3 className="text-lg font-semibold text-white">Scoreboard</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-slate-900/80 p-5 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Player X</p>
          <p className="mt-3 text-3xl font-semibold text-cyan-300">{scores.X}</p>
        </div>
        <div className="rounded-3xl bg-slate-900/80 p-5 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Draws</p>
          <p className="mt-3 text-3xl font-semibold text-slate-200">{scores.draws}</p>
        </div>
        <div className="rounded-3xl bg-slate-900/80 p-5 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Player O</p>
          <p className="mt-3 text-3xl font-semibold text-violet-300">{scores.O}</p>
        </div>
      </div>
    </div>
  );
}

export default Scoreboard;
