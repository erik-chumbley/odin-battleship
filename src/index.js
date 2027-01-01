import GameController from "./gameController.js";
import { renderBoard, setStatus } from "./dom.js";

const game = new GameController();

const playerBoardEl = document.getElementById('player-board');
const computerBoardEl = document.getElementById('computer-board');
const statusEl = document.getElementById('status-message');
const restartBtn = document.getElementById('restart-btn');
const randomizeBtn = document.getElementById('randomize-btn');

let gameStarted = false;

function handleEnemyCellClick(row, col) {
  const outcome = game.playRound(row, col);
  if (!outcome) return;

  gameStarted = true;
  randomizeBtn.disabled = true;

  if (outcome.gameOver) {
    setStatus(
      statusEl,
      outcome.winner === 'human'
      ? 'You sank all enemy ships! You win!'
      : 'All your ships were sunk. Computer wins.'
    );
  } else {
    const pMsg = outcome.playerMove.result === 'sunk'
    ? 'You sank a ship!'
    : `Your shot: ${outcome.playerMove.result}.`;
    const cMsg = outcome.computerMove.result === 'sunk'
    ? 'Enemy sank one of your ships!'
    : `Enemy shot: ${outcome.computerMove.result}.`;
    setStatus(statusEl, `${pMsg} ${cMsg}`);
  }

  updateUI();
}

function updateUI() {
  renderBoard(playerBoardEl, game.human.gameboard, { hideShips: false });
  renderBoard(computerBoardEl, game.computer.gameboard, {
    hideShips: true,
    onCellClick: game.gameOver ? null : handleEnemyCellClick,
  });
}

restartBtn.addEventListener('click', () => {
  game.reset();
  gameStarted = false;
  randomizeBtn.disabled = false;
  setStatus(statusEl, 'Click a cell on the enemy board to attack.');
  updateUI();
});

randomizeBtn.addEventListener('click', () => {
  if (gameStarted) return;
  game.reset();
  updateUI();
});

updateUI();