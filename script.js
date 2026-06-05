let boardState = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X"; 
let isGameActive = true;
let gameMode = "pvp"; 

const statusDisplay = document.getElementById('gameStatus');
const cells = document.querySelectorAll('.cell');

// Winning conditions on a $3 \times 3$ grid
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

function setMode(mode) {
    gameMode = mode;
    // UI active button toggle fix
    document.getElementById('pvpBtn').classList.toggle('active', mode === 'pvp');
    document.getElementById('aiBtn').classList.toggle('active', mode === 'ai');
    restartGame();
}

function handleCellClick(clickedCellIndex) {
    if (boardState[clickedCellIndex] !== "" || !isGameActive) return;

    makeMove(clickedCellIndex, currentPlayer);
    checkResult();

    // If Vs Computer is active and it's O's turn
    if (gameMode === "ai" && isGameActive && currentPlayer === "O") {
        isGameActive = false; // Temporarily block clicks
        setTimeout(computerMove, 500); // 0.5 sec realistic delay
    }
}

function makeMove(index, player) {
    boardState[index] = player;
    cells[index].innerText = player;
    cells[index].classList.add(player.toLowerCase());
    
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.innerText = `Player ${currentPlayer}'s Turn`;
}

function computerMove() {
    let emptyCells = [];
    for (let i = 0; i < boardState.length; i++) {
        if (boardState[i] === "") emptyCells.push(i);
    }

    if (emptyCells.length > 0) {
        const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        isGameActive = true; 
        makeMove(randomIndex, "O");
        checkResult();
    }
}

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = boardState[winCondition[0]];
        let b = boardState[winCondition[1]];
        let c = boardState[winCondition[2]];

        if (a === "" || b === "" || c === "") continue;
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        const winner = currentPlayer === "X" ? "O" : "X";
        statusDisplay.innerText = `🎉 Player ${winner} WINS!`;
        statusDisplay.style.color = winner === "X" ? "#ff4a5a" : "#00d9ff";
        isGameActive = false;
        return;
    }

    let roundDraw = !boardState.includes("");
    if (roundDraw) {
        statusDisplay.innerText = "🤝 Match Draw!";
        statusDisplay.style.color = "#ffc107";
        isGameActive = false;
        return;
    }
}

function restartGame() {
    boardState = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    isGameActive = true;
    statusDisplay.innerText = "Player X's Turn";
    statusDisplay.style.color = "#e0e0e0";
    
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o');
    });
}