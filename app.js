class Cube {
  constructor() {
    this.faces = {
      U: Array(9).fill('w'),
      D: Array(9).fill('y'),
      L: Array(9).fill('o'),
      R: Array(9).fill('r'),
      F: Array(9).fill('g'),
      B: Array(9).fill('b')
    };
    this.moveHistory = [];
  }

  rotateFaceArray(face) {
    const f = this.faces[face];
    this.faces[face] = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];
  }

  // Perform a real front face clockwise rotation
  moveF() {
    // Rotate front face
    this.rotateFaceArray('F');

    // Cycle edges: U -> R -> D -> L
    const U = this.faces.U.slice();
    const R = this.faces.R.slice();
    const D = this.faces.D.slice();
    const L = this.faces.L.slice();

    // Save top row of U
    const temp = [U[6], U[7], U[8]];

    // Left column of L (reversed) -> top row of U
    [this.faces.U[6], this.faces.U[7], this.faces.U[8]] =
      [L[8], L[5], L[2]];

    // Bottom row of D -> left column of L
    [this.faces.L[8], this.faces.L[5], this.faces.L[2]] =
      [D[2], D[1], D[0]];

    // Right column of R (reversed) -> bottom row of D
    [this.faces.D[0], this.faces.D[1], this.faces.D[2]] =
      [R[6], R[3], R[0]];

    // Temp (top row of U) -> right column of R
    [this.faces.R[0], this.faces.R[3], this.faces.R[6]] = temp;

    this.moveHistory.push('F'); // Track move
  }

  // Counter-clockwise front move (inverse of F)
  moveFPrime() {
    // F' is F done 3 times
    this.moveF(); this.moveF(); this.moveF();
  }

  scramble() {
    this.moveHistory = []; // clear previous
    for (let i = 0; i < 10; i++) {
      this.moveF();
    }
  }

  solve() {
    // Reverse all moves and apply their inverses
    const reverseMoves = [...this.moveHistory].reverse();
    reverseMoves.forEach(m => {
      if (m === 'F') this.moveFPrime();
    });
    this.moveHistory = [];
  }
}

// ======== Rendering Logic ========
const colorMap = { w: 'white', y: 'yellow', o: 'orange', r: 'red', g: 'green', b: 'blue' };
const cube = new Cube();
const cubeContainer = document.getElementById('cube');

function renderCube() {
  cubeContainer.innerHTML = '';
  const layout = [
    ['','','U','',''],
    ['L','F','R','B',''],
    ['','','D','','']
  ];

  layout.forEach(row => {
    row.forEach(face => {
      if (face === '') {
        for (let i = 0; i < 3; i++) addEmpty();
      } else {
        for (let i = 0; i < 9; i++) {
          const sticker = document.createElement('div');
          sticker.className = 'sticker';
          sticker.style.background = colorMap[cube.faces[face][i]];
          cubeContainer.appendChild(sticker);
        }
      }
    });
  });

  function addEmpty() {
    const empty = document.createElement('div');
    empty.className = 'sticker';
    empty.style.visibility = 'hidden';
    cubeContainer.appendChild(empty);
  }
}

// ======== Buttons ========
document.getElementById('scrambleBtn').addEventListener('click', () => {
  cube.scramble();
  renderCube();
});

document.getElementById('solveBtn').addEventListener('click', () => {
  cube.solve();
  renderCube();
});

renderCube();

const moves = ['F','U','R','L','B','D'];
const random = moves[Math.floor(Math.random()*moves.length)];
this[ `move${random}` ]();
