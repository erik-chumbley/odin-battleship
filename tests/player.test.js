import Player from '../src/game/player.js';
import Ship from '../src/game/ship.js';

describe('Player', () => {
  test('player can attack enemy gameboard', () => {
    const human = new Player('Human');
    const computer = new Player('Computer', true);
    computer.gameboard.placeShip(new Ship(1), 0, 0, true);

    const outcome = human.attack(computer.gameboard, 0, 0);
    expect(outcome.result).toBe('sunk');
    expect(computer.gameboard.allShipsSunk()).toBe(true);
  });

  test('computer randomAttack hits a valid unattacked coordinate', () => {
    const human = new Player('Human');
    const computer = new Player('Computer', true);

    const outcome = computer.randomAttack(human.gameboard);
    expect(outcome.valid).toBe(true);
    expect(human.gameboard.hasBeenAttacked(...outcome.coords)).toBe(true);
  });
});