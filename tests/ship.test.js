import Ship from '../src/game/ship.js';

describe('Ship', () => {
  test('initializes with correct length and 0 hits', () => {
    const ship = new Ship(3);
    expect(ship.length).toBe(3);
    expect(ship.hits).toBe(0);
    expect(ship.isSunk()).toBe(false);
  });

  test('hit() increments hits', () => {
    const ship = new Ship(2);
    ship.hit();
    expect(ship.hits).toBe(1);
    expect(ship.isSunk()).toBe(false);
  });

  test('isSunk() returns true when hits equal length', () => {
    const ship = new Ship(2);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });

  test('throws error if length <= 0', () => {
    expect(() => new Ship(0)).toThrow();
  });
});