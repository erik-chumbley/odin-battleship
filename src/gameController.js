import Player from './game/player.js';
import Ship from './game/ship.js';

const FLEET_LENGTHS = [5, 4, 3, 3, 2];

export default class GameController {
  constructor() {
    this.reset();
  }

  reset() {
    this.human = new Player('You', false);
    this.computer = new Player('Computer', true);
    this.currentTurn = 'human';
    this.gameOver = false;
    this.winner = null;

    this.placeFleetRandomly(this.human.gameboard);
    this.placeFleetRandomly(this.computer.gameboard);
  }

  placeFleetRandomly(gameboard) {
    FLEET_LENGTHS.forEach((length) => {
      let placed = false;
      while (!placed) {
        const isHorizontal = Math.random() < 0.5;
        const row = Math.floor(Math.random() * gameboard.size);
        const col = Math.floor(Math.random() * gameboard.size);
        placed = gameboard.placeShip(new Ship(length), row, col, isHorizontal);
      }
    });
  }

  playRound(row, col) {
    if (this.gameOver || this.currentTurn !== 'human') return null;

    const playerMove = this.human.attack(this.computer.gameboard, row, col);
    if (!playerMove.valid) return null;

    if (this.computer.gameboard.allShipsSunk()) {
      this.gameOver = true;
      this.winner = 'human';
      return { playerMove, computerMove: null, gameOver: true, winner: 'human' };
    }

    this.currentTurn = 'computer';
    const computerMove = this.computer.randomAttack(this.human.gameboard);

    if (this.human.gameboard.allShipsSunk()) {
      this.gameOver = true;
      this.winner = 'computer';
      return { playerMove, computerMove, gameOver: true, winner: 'computer' };
    }

    this.currentTurn = 'human';
    return { playerMove, computerMove, gameOver: false, winner: null };
  }
}