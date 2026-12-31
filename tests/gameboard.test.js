import Gameboard from '../src/game/gameboard.js';
import Ship from '../src/game/ship.js';

describe('Gameboard', () => {
  let board;

  beforeEach(() => {
    board = new Gameboard();
  });

  test('places ships horizontally and vertically', () => {
    const ship1 = new Ship(3);
    const ship2 = new Ship(2);
    expect(board.placeShip(ship1, 0, 0, true)).toBe(true);
    expect(board.placeShip(ship2, 2, 2, false)).toBe(true);
    expect(board.board[0][2].ship).toBe(ship1);
    expect(board.board[3][2].ship).toBe(ship2);
  });

  test.skip('prevents out-of-bounds or overlapping placements', () => {
    const ship1 = new Ship(3);
    const ship2 = new Ship(3);
    board.placeShip(ship1, 0, 0, true);
    expect(board.placeShip(ship2, 0, 2, false)).toBe(false); // overlaps
    expect(board.placeShip(ship2, 0, 8, true)).toBe(false); // out of bounds
  });

  test.skip('records hits and misses correctly', () => {
    const ship = new Ship(2);
    board.placeShip(ship, 1, 1, true);

    expect(board.receiveAttack(1, 1).result).toBe('hit');
    expect(ship.hits).toBe(1);

    expect(board.receiveAttack(5, 5).result).toBe('miss');
    expect(board.missedAttacks).toEqual([[5, 5]]);
  });

  test.skip('prevents attacking the same coordinate twice', () => {
    expect(board.receiveAttack(0, 0).valid).toBe(true);
    expect(board.receiveAttack(0, 0).valid).toBe(false);
  });

  test.skip('reports when all ships are sunk', () => {
    const ship = new Ship(2);
    board.placeShip(ship, 0, 0, true);
    board.receiveAttack(0, 0);
    expect(board.allShipsSunk()).toBe(false);
    board.receiveAttack(0, 1);
    expect(board.allShipsSunk()).toBe(true);
  });
});