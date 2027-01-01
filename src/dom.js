export function renderBoard(container, gameboard, { hideShips = false, onCellClick = null } = {}) {
  container.innerHTML = '';

  for (let r = 0; r < gameboard.size; r++) {
    for (let c = 0; c < gameboard.size; c++) {
      const cellEl = document.createElement('div');
      cellEl.classList.add('cell');
      cellEl.dataset.row = r;
      cellEl.dataset.col = c;

      const hasShip = gameboard.board[r][c] !== null;
      const isAttacked = gameboard.hasBeenAttacked(r, c);

      if (hasShip && !hideShips) {
        cellEl.classList.add('ship');
      }

      if (isAttacked) {
        cellEl.classList.add(hasShip ? 'hit' : 'miss');
      }

      if (onCellClick && !isAttacked) {
        cellEl.addEventListener('click', () => onCellClick(r, c));
      }

      container.appendChild(cellEl);
    }
  }
}

export function setStatus(el, text) {
  el.textContent = text;
}