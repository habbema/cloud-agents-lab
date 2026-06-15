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

const welcomeScreen = document.getElementById('welcome-screen');
const gameScreen = document.getElementById('game-screen');
const welcomeForm = document.getElementById('welcome-form');
const playerNameInput = document.getElementById('player-name');
const gameSubtitle = document.getElementById('game-subtitle');
const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');
const resetScoresBtn = document.getElementById('reset-scores-btn');
const changePlayerBtn = document.getElementById('change-player-btn');
const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const scoreDrawEl = document.getElementById('score-draw');
const labelXEl = document.getElementById('label-x');
const labelOEl = document.getElementById('label-o');

let playerName = '';
let playerSymbol = 'X';
let currentPlayer = 'X';
let gameBoard = Array(9).fill(null);
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };

function getPlayerLabel(symbol) {
  if (symbol === playerSymbol) {
    return playerName;
  }
  return 'Adversário';
}

function getStartingPlayer() {
  return 'X';
}

function updateStatus(message, className = '') {
  statusEl.innerHTML = message;
  statusEl.className = `status ${className}`.trim();
}

function getTurnStatusMessage() {
  const label = getPlayerLabel(currentPlayer);
  return `Vez de <strong>${label}</strong> (<strong>${currentPlayer}</strong>)`;
}

function getWinnerStatusMessage(winner) {
  const label = getPlayerLabel(winner);
  return `<strong>${label}</strong> venceu!`;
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
      getWinnerStatusMessage(result.winner),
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
  updateStatus(getTurnStatusMessage());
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

function updatePlayerLabels() {
  labelXEl.textContent = getPlayerLabel('X');
  labelOEl.textContent = getPlayerLabel('O');
  gameSubtitle.textContent = `${getPlayerLabel('X')} vs ${getPlayerLabel('O')}`;
}

function restartGame() {
  gameBoard = Array(9).fill(null);
  currentPlayer = getStartingPlayer();
  gameActive = true;

  cells.forEach((cell) => {
    cell.textContent = '';
    cell.disabled = false;
    cell.className = 'cell';
  });

  updateStatus(getTurnStatusMessage());
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  restartGame();
}

function showWelcomeScreen() {
  gameScreen.classList.add('hidden');
  welcomeScreen.classList.remove('hidden');
  playerNameInput.focus();
}

function startGame(name, symbol) {
  playerName = name;
  playerSymbol = symbol;

  const symbolInput = welcomeForm.querySelector(`input[value="${symbol}"]`);
  if (symbolInput) {
    symbolInput.checked = true;
  }

  updatePlayerLabels();
  resetScores();
  welcomeScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
}

function handleWelcomeSubmit(e) {
  e.preventDefault();

  const name = playerNameInput.value.trim();
  const symbol = welcomeForm.querySelector('input[name="player-symbol"]:checked')?.value;

  if (!name || !symbol) {
    return;
  }

  startGame(name, symbol);
}

welcomeForm.addEventListener('submit', handleWelcomeSubmit);
cells.forEach((cell) => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
resetScoresBtn.addEventListener('click', resetScores);
changePlayerBtn.addEventListener('click', showWelcomeScreen);

playerNameInput.focus();
