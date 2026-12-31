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
    if (
      row < 0 ||
      col < 0 ||
      row >= this.size ||
      col >= this.size
    ) {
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

  receiveAttack(row, col) {
    const key = `${row},${col}`;
    if (
      row < 0 ||
      col < 0 ||
      row >= this.size ||
      col >= this.size ||
      this.attackedCoords.has(key)
    ) {
      return { valid: false, result: 'invalid' };
    }

    this.attackedCoords.add(key);
    const cell = this.board[row][col];

    if (cell === null) {
      this.missedAttacks.push([row, col]);
      return { valid: true, result: 'miss' };
    }

    cell.ship.hit();
    this.hitAttacks.push([row, col]);
    return {
      valid: true,
      result: cell.ship.isSunk() ? 'sunk' : 'hit',
      ship: cell.ship,
    };
  }

  allShipsSunk() {
    return this.ships.length > 0 && this.ships.every((ship) => ship.isSunk());
  }

  hasBeenAttacked(row, col) {
    return this.attackedCoords.has(`${row},${col}`);
  }
}