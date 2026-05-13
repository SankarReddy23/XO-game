import { useEffect, useMemo, useState } from 'react';
import Board from './components/Board';
import Scoreboard from './components/Scoreboard';
import Modal from './components/Modal';
import Confetti from './components/Confetti';
import {
  getBestMove,
  getWinningLine,
  isDraw,
  isWinner,
  isGameOver,
  initialBoard
} from './lib/gameLogic';

const STORAGE_KEY = 'modern-tic-tac-toe-settings';
const defaultPreferences = {
  mode: 'pvp',
  difficulty: 'hard',
  theme: 'dark',
  soundEnabled: true
};

function App() {
  const [board, setBoard] = useState(initialBoard);
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);
  const [history, setHistory] = useState([]);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [mode, setMode] = useState(defaultPreferences.mode);
  const [difficulty, setDifficulty] = useState(defaultPreferences.difficulty);
  const [theme, setTheme] = useState(defaultPreferences.theme);
  const [soundEnabled, setSoundEnabled] = useState(defaultPreferences.soundEnabled);
  const [toast, setToast] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return;
    }

    try {
      const parsed = JSON.parse(saved);
      if (parsed.mode) setMode(parsed.mode);
      if (parsed.difficulty) setDifficulty(parsed.difficulty);
      if (typeof parsed.soundEnabled === 'boolean') setSoundEnabled(parsed.soundEnabled);
      if (parsed.theme) setTheme(parsed.theme);
      if (parsed.scores) setScores(parsed.scores);
    } catch (error) {
      console.warn('Failed to parse saved preferences', error);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ scores, mode, difficulty, theme, soundEnabled })
    );
  }, [scores, mode, difficulty, theme, soundEnabled]);

  useEffect(() => {
    if (mode !== 'pvei' || winner || currentPlayer !== 'O') {
      return;
    }

    const timer = window.setTimeout(() => {
      const aiMove = getBestMove(board, difficulty, 'O');
      if (aiMove !== null) {
        applyMove(aiMove, 'O');
      }
    }, 360);

    return () => {
      window.clearTimeout(timer);
    };
  }, [board, currentPlayer, winner, mode, difficulty]);

  useEffect(() => {
    if (!showConfetti) {
      return;
    }

    const timer = window.setTimeout(() => setShowConfetti(false), 3200);
    return () => window.clearTimeout(timer);
  }, [showConfetti]);

  const statusLabel = useMemo(() => {
    if (winner) {
      return winner === 'draw' ? "It's a draw" : `Player ${winner} wins`;
    }
    return `Turn: ${currentPlayer}`;
  }, [winner, currentPlayer]);

  const modeLabel = useMemo(() => {
    if (mode === 'pvp') return 'Player vs Player';
    return difficulty === 'hard' ? 'Player vs Unbeatable AI' : 'Player vs Easy AI';
  }, [mode, difficulty]);

  const generateToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  };

  const playSound = (kind) => {
    if (!soundEnabled || typeof window.AudioContext === 'undefined') {
      return;
    }

    const tone = {
      move: 380,
      error: 190,
      win: 550,
      draw: 250
    }[kind] || 320;

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = tone;
    osc.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    osc.start(ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.16);
    osc.stop(ctx.currentTime + 0.18);
  };

  const applyMove = (index, player) => {
    if (board[index] !== ' ' || winner) {
      playSound('error');
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = player;
    setHistory((prev) => [...prev, { board: [...board], currentPlayer }]);
    setBoard(nextBoard);

    if (isWinner(nextBoard, player)) {
      const line = getWinningLine(nextBoard, player);
      setWinner(player);
      setWinningLine(line);
      setScores((prev) => ({ ...prev, [player]: prev[player] + 1 }));
      setShowConfetti(true);
      playSound('win');
      generateToast(`Player ${player} wins!`);
      return;
    }

    if (isDraw(nextBoard)) {
      setWinner('draw');
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      playSound('draw');
      generateToast("It's a tie!");
      return;
    }

    setCurrentPlayer(player === 'X' ? 'O' : 'X');
    playSound('move');
  };

  const handleTileClick = (index) => {
    if (mode === 'pvei' && currentPlayer === 'O') {
      return;
    }

    applyMove(index, currentPlayer);
  };

  const restartGame = () => {
    setBoard(initialBoard);
    setCurrentPlayer('X');
    setWinner(null);
    setWinningLine([]);
    setHistory([]);
    generateToast('Game restarted');
  };

  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
    generateToast('Scores reset');
  };

  const handleUndo = () => {
    if (history.length === 0 || winner) {
      return;
    }

    const previous = history[history.length - 1];
    setBoard(previous.board);
    setCurrentPlayer(previous.currentPlayer);
    setHistory((prev) => prev.slice(0, -1));
    setWinner(null);
    setWinningLine([]);
    generateToast('Move undone');
  };

  const updateMode = (newMode) => {
    setMode(newMode);
    restartGame();
  };

  const updateDifficulty = (newDifficulty) => {
    setDifficulty(newDifficulty);
    if (mode === 'pvei') {
      restartGame();
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => !prev);
    generateToast(soundEnabled ? 'Sound disabled' : 'Sound enabled');
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-900 text-slate-100 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-soft backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">Premium Casual Game</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Modern Tic Tac Toe</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
              Responsive, animated Tic Tac Toe with Player vs Player and configurable AI.
            </p>
          </div>

          <div className="grid gap-3 sm:w-[320px]">
            <div className="rounded-3xl bg-slate-950/70 p-4 shadow-glow ring-1 ring-white/10 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Game mode</p>
              <p className="mt-2 text-lg font-semibold text-white">{modeLabel}</p>
              <p className="mt-2 text-sm text-slate-400">{statusLabel}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={restartGame}
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300/70"
              >
                Restart Game
              </button>
              <button
                type="button"
                onClick={resetScores}
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/30"
              >
                Reset Scores
              </button>
            </div>
          </div>
        </header>

        <main className="grid flex-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-soft backdrop-blur-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Game board</h2>
                <p className="mt-1 text-sm text-slate-400">Tap or click a square to place your mark.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => updateMode('pvp')}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${mode === 'pvp' ? 'bg-cyan-500 text-slate-950 shadow-glow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  PvP
                </button>
                <button
                  type="button"
                  onClick={() => updateMode('pvei')}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${mode === 'pvei' ? 'bg-cyan-500 text-slate-950 shadow-glow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  PvAI
                </button>
              </div>
            </div>

            <Board
              board={board}
              currentPlayer={currentPlayer}
              onTileClick={handleTileClick}
              winningLine={winningLine}
              disabled={Boolean(winner) || (mode === 'pvei' && currentPlayer === 'O')}
            />

            <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-sm text-slate-300 shadow-soft">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium text-slate-100">Current strategy</span>
                <span className="rounded-2xl bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
                  {mode === 'pvp' ? 'Classic' : difficulty === 'hard' ? 'Hard' : 'Easy'}
                </span>
              </div>
              {mode === 'pvei' && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateDifficulty('easy')}
                    className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${difficulty === 'easy' ? 'bg-cyan-500 text-slate-950 shadow-glow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                  >
                    Easy
                  </button>
                  <button
                    type="button"
                    onClick={() => updateDifficulty('hard')}
                    className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${difficulty === 'hard' ? 'bg-cyan-500 text-slate-950 shadow-glow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                  >
                    Hard
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-sm shadow-soft sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-400">Accessibility</p>
                <p className="mt-1 text-sm text-slate-300">Keyboard support, screen reader labels, and crisp transitions.</p>
              </div>
              <button
                type="button"
                onClick={handleUndo}
                disabled={history.length === 0 || Boolean(winner)}
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-700 disabled:pointer-events-none disabled:opacity-40"
              >
                Undo Move
              </button>
            </div>
          </section>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-soft backdrop-blur-xl">
            <Scoreboard scores={scores} />

            <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-sm shadow-soft">
              <h3 className="text-lg font-semibold text-white">Game settings</h3>
              <div className="grid gap-3">
                <label className="flex items-center justify-between rounded-3xl bg-slate-900 p-4 transition hover:bg-slate-800">
                  <span>Dark / Light theme</span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    {theme === 'dark' ? 'Dark' : 'Light'}
                  </button>
                </label>
                <label className="flex items-center justify-between rounded-3xl bg-slate-900 p-4 transition hover:bg-slate-800">
                  <span>Sound effects</span>
                  <button
                    type="button"
                    onClick={toggleSound}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${soundEnabled ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                  >
                    {soundEnabled ? 'On' : 'Off'}
                  </button>
                </label>
              </div>
            </div>

            <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-sm shadow-soft">
              <h3 className="text-lg font-semibold text-white">Quick tips</h3>
              <ul className="space-y-3 text-slate-400">
                <li>• Use buttons or keyboard navigation to place marks.</li>
                <li>• Hard AI uses unbeatable minimax strategy.</li>
                <li>• Undo only works while a round is active.</li>
              </ul>
            </div>
          </aside>
        </main>
      </div>

      {toast && <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900/95 px-6 py-3 text-sm font-semibold text-white shadow-soft ring-1 ring-cyan-500/30 backdrop-blur-md">{toast}</div>}
      {winner && <Modal winner={winner} onRestart={restartGame} />}
      {showConfetti && <Confetti />}
    </div>
  );
}

export default App;
