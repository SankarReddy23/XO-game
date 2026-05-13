export const initialBoard = Array(9).fill(' ');

export const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

export const isWinner = (board, player) =>
  winningLines.some((line) => line.every((position) => board[position] === player));

export const getWinningLine = (board, player) =>
  winningLines.find((line) => line.every((position) => board[position] === player)) || [];

export const isDraw = (board) => board.every((space) => space !== ' ');

export const isGameOver = (board) =>
  isWinner(board, 'X') || isWinner(board, 'O') || isDraw(board);

export const getAvailableMoves = (board) =>
  board.map((space, index) => (space === ' ' ? index : null)).filter((value) => value !== null);

const getOpponent = (player) => (player === 'X' ? 'O' : 'X');

const evaluateBoard = (board) => {
  if (isWinner(board, 'O')) return 10;
  if (isWinner(board, 'X')) return -10;
  return 0;
};

const minimax = (board, player) => {
  const availableMoves = getAvailableMoves(board);
  const score = evaluateBoard(board);

  if (score !== 0 || availableMoves.length === 0) {
    return { score, move: null };
  }

  const isMaximizing = player === 'O';
  const results = [];

  for (const move of availableMoves) {
    const nextBoard = [...board];
    nextBoard[move] = player;
    const result = minimax(nextBoard, getOpponent(player));
    results.push({ move, score: result.score });
  }

  if (isMaximizing) {
    const best = results.reduce((bestResult, current) =>
      current.score > bestResult.score ? current : bestResult,
    results[0]);
    return best;
  }

  const best = results.reduce((bestResult, current) =>
    current.score < bestResult.score ? current : bestResult,
  results[0]);
  return best;
};

export const getBestMove = (board, difficulty, aiPlayer) => {
  const availableMoves = getAvailableMoves(board);
  if (availableMoves.length === 0) return null;

  if (difficulty === 'easy') {
    const random = availableMoves[Math.floor(Math.random() * availableMoves.length)];
    return random;
  }

  const best = minimax(board, aiPlayer);
  return best.move;
};
