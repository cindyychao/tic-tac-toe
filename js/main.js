/*----- constants -----*/

const cells = Array.from(document.getElementsByClassName('cell'));
const playerText = document.getElementById('playerText');
const restartBtn = document.getElementById('btn');

const player_O = "O";
const player_X = "X";

const winCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
    [2,5,8]
];

/*----- state -----*/

let currentPlayer = player_X;
let spaces = Array(9).fill(null);
let gameOver = false;

/*----- functions -----*/

// Runs when a cell is clicked
function playerMove(evt) {
    const id = Number(evt.currentTarget.dataset.index);
    if (gameOver || spaces[id]) return;

    spaces[id] = currentPlayer;

    const winningLine = playerHasWon();
    if (winningLine) {
        gameOver = true;
        render(`${currentPlayer} wins!`, winningLine);
    } else if (spaces.every(Boolean)) {
        gameOver = true;
        render("It's a tie");
    } else {
        currentPlayer = currentPlayer === player_X ? player_O : player_X;
        render(`${currentPlayer}'s turn`);
    }
}

// Returns the three winning positions, or undefined if nobody has won yet
function playerHasWon() {
    return winCombinations.find(([a, b, c]) =>
        spaces[a] && spaces[a] === spaces[b] && spaces[a] === spaces[c]
    );
}

// Draws the board and message from the current state
function render(message, winningLine = []) {
    playerText.textContent = message;
    cells.forEach((cell, i) => {
        cell.textContent = spaces[i] || '';
        cell.classList.toggle('win', winningLine.includes(i));
        cell.setAttribute('aria-disabled', gameOver || Boolean(spaces[i]));
        cell.setAttribute('aria-label', `Row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}: ${spaces[i] || 'empty'}`);
    });
}

// Resets everything for a new game
function replay() {
    spaces.fill(null);
    currentPlayer = player_X;
    gameOver = false;
    render('X goes first');
}

cells.forEach(cell => cell.addEventListener('click', playerMove));
restartBtn.addEventListener('click', replay);
replay();
