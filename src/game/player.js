import Gameboard from './gameboard.js';

export default class Player {
  constructor(name, isComputer = false) {
    this.name = name;
    this.isComputer = isComputer;
    this.gameboard = new Gameboard();
  }

  attack(enemyGameboard, row, col) {
    return enemyGameboard.receiveAttack(row, col);
  }

  randomAttack(enemyGameboard) {
    const available = [];
    for (let r = 0; r < enemyGameboard.size; r++) {
      for (let c = 0; c < enemyGameboard.size; c++) {
        if (!enemyGameboard.hasBeenAttacked(r, c)) {
          available.push([r, c]);
        }
      }
    }

    if (available.length === 0) {
      return { valid: false, result: 'invalid' };
    }

    const [row, col] = available[Math.floor(Math.random() * available.length)];
    return {
      coords: [row, col],
      ...enemyGameboard.receiveAttack(row, col),
    };
  }
}