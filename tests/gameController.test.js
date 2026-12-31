import GameController from "../src/gameController.js";
import Ship from "../src/game/ship.js";

describe('GameController', () => {
  let controller;

  beforeEach(() => {
    controller = new GameController();
  });

  test('initializes with two players, human turn, and full fleets placed', () => {
    expect(controller.human.name).toBe('You');
    expect(controller.human.isComputer).toBe(false);
    expect(controller.computer.name).toBe('Computer');
    expect(controller.computer.isComputer).toBe(true);

    expect(controller.currentTurn).toBe('human');
    expect(controller.gameOver).toBe(false);
    expect(controller.winner).toBeNull();

    // Default FLEET_LENGTHS = [5, 4, 3, 3, 2]
    expect(controller.human.gameboard.ships).toHaveLength(5);
    expect(controller.computer.gameboard.ships).toHaveLength(5);
    expect(
      controller.human.gameboard.ships.map((s) => s.length).sort((a, b) => b - a)
    ).toEqual([5, 4, 3, 3, 2]);
  });

  test('playRound executes a human attack and a computer counter-attack', () => {
    const outcome = controller.playRound(0, 0);

    expect(outcome).not.toBeNull();
    expect(outcome.playerMove.valid).toBe(true);
    expect(outcome.computerMove).not.toBeNull();
    expect(outcome.computerMove.valid).toBe(true);
    expect(outcome.gameOver).toBe(false);
    expect(outcome.winner).toBeNull();
    expect(controller.currentTurn).toBe('human');
    expect(controller.computer.gameboard.hasBeenAttacked(0, 0)).toBe(true);
  });

  test('returns null for duplicate or out-of-bounds attacks without advancing turn', () => {
    const first = controller.playRound(4, 4);
    expect(first.playerMove.valid).toBe(true);

    const duplicate = controller.playRound(4, 4);
    expect(duplicate).toBeNull();

    const outOfBounds = controller.playRound(-1, 0);
    expect(outOfBounds).toBeNull();
    expect(controller.currentTurn).toBe('human');
  });

  test('declares human winner when all computer ships are sunk', () => {
    // Replace random fleets with a single 1-cell ship for deterministic testing
    controller.computer.gameboard.board = Array.from({ length: 10 }, () =>
      Array(10).fill(null)
    );
    controller.computer.gameboard.ships = [];
    controller.computer.gameboard.placeShip(new Ship(1), 2, 3, true);

    const outcome = controller.playRound(2, 3);

    expect(outcome).toEqual({
      playerMove: expect.objectContaining({ valid: true, result: 'sunk' }),
      computerMove: null,
      gameOver: true,
      winner: 'human',
    });
    expect(controller.gameOver).toBe(true);
    expect(controller.winner).toBe('human');
    expect(controller.playRound(0, 0)).toBeNull();
  });

  test('declares computer winner when all human ships are sunk on its counter-attack', () => {
    // Leave human with a single 1-cell ship and pre-attack all other 99 cells
    controller.human.gameboard.board = Array.from({ length: 10 }, () =>
      Array(10).fill(null)
    );
    controller.human.gameboard.ships = [];
    controller.human.gameboard.attackedCoords.clear();
    controller.human.gameboard.placeShip(new Ship(1), 0, 0, true);

    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        if (r !== 0 || c !== 0) {
          controller.human.gameboard.attackedCoords.add(`${r},${c}`);
        }
      }
    }

    const outcome = controller.playRound(5, 5);

    expect(outcome.gameOver).toBe(true);
    expect(outcome.winner).toBe('computer');
    expect(outcome.computerMove).toEqual(
      expect.objectContaining({ coords: [0, 0], valid: true, result: 'sunk' })
    );
    expect(controller.gameOver).toBe(true);
  });

  test('reset() restores initial state after a game ends', () => {
    controller.gameOver = true;
    controller.winner = 'human';
    controller.currentTurn = 'computer';

    controller.reset();

    expect(controller.gameOver).toBe(false);
    expect(controller.winner).toBeNull();
    expect(controller.currentTurn).toBe('human');
    expect(controller.computer.gameboard.attackedCoords.size).toBe(0);
    expect(controller.human.gameboard.attackedCoords.size).toBe(0);
  });
});