const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');
const resetScoresBtn = document.getElementById('reset-scores-btn');
const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const scoreDrawEl = document.getElementById('score-draw');

let currentPlayer = 'X';
let gameBoard = Array(9).fill(null);
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };

function updateStatus(message, className = '') {
  statusEl.innerHTML = message;
  statusEl.className = `status ${className}`.trim();
}

function checkWinner() {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (
      gameBoard[a] &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[a] === gameBoard[c]
    ) {
      return { winner: gameBoard[a], line: [a, b, c] };
    }
  }

  if (gameBoard.every((cell) => cell !== null)) {
    return { winner: null, line: null };
  }

  return null;
}

function highlightWinningCells(line) {
  line.forEach((index) => {
    cells[index].classList.add('win');
  });
}

function handleCellClick(e) {
  const cell = e.target;
  const index = Number(cell.dataset.index);

  if (!gameActive || gameBoard[index] !== null) return;

  gameBoard[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;

  const result = checkWinner();

  if (result?.winner) {
    gameActive = false;
    highlightWinningCells(result.line);
    scores[result.winner]++;
    updateScoreboard();
    updateStatus(
      `<strong>${result.winner}</strong> venceu!`,
      `winner-${result.winner.toLowerCase()}`
    );
    disableAllCells();
    return;
  }

  if (result && result.winner === null) {
    gameActive = false;
    scores.draw++;
    updateScoreboard();
    updateStatus('Empate!', 'draw');
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus(`Vez do jogador <strong>${currentPlayer}</strong>`);
}

function disableAllCells() {
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function updateScoreboard() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draw;
}

function restartGame() {
  gameBoard = Array(9).fill(null);
  currentPlayer = 'X';
  gameActive = true;

  cells.forEach((cell) => {
    cell.textContent = '';
    cell.disabled = false;
    cell.className = 'cell';
  });

  updateStatus('Vez do jogador <strong>X</strong>');
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  restartGame();
}

cells.forEach((cell) => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
resetScoresBtn.addEventListener('click', resetScores);

updateStatus('Vez do jogador <strong>X</strong>');
