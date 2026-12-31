export default class Gameboard {
  constructor(size = 10) {
    this.size = size;
    // Grid stores either null or { ship, index }
    this.board = Array.from({ length: size }, () => Array(size).fill(null));
    this.ships = [];
    this.missedAttacks = [];
    this.hitAttacks = [];
    this.attackedCoords = new Set();
  }

  #isValidPlacement(length, row, col, isHorizontal) {
    if (row < 0 || col < 0 || row >= this.size || col >= this.size) {
      return false;
    }

    for (let i = 0; i < length; i++) {
      const r = isHorizontal ? row : row + i;
      const c = isHorizontal ? col + i : col;

      if (r >= this.size || c >= this.size) return false;
      if (this.board[r][c] !== null) return false;
    }
    return true;
  }

  placeShip(ship, row, col, isHorizontal = true) {
    if (!this.#isValidPlacement(ship.length, row, col, isHorizontal)) {
      return false;
    }

    for (let i = 0; i < ship.length; i++) {
      const r = isHorizontal ? row : row + i;
      const c = isHorizontal ? col + i : col;
      this.board[r][c] = { ship, index: i };
    }

    this.ships.push(ship);
    return true;
  }
}