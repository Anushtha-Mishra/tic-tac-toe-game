let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameOver = false;

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

// Popup elements
const popup = document.createElement("div");
popup.classList.add("popup");
popup.innerHTML = `
  <div class="popup-content">
    <h2 id="popup-text"></h2>
    <button onclick="closePopup()">Play Again</button>
  </div>
`;
document.body.appendChild(popup);

const popupText = popup.querySelector("#popup-text");

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function createBoard() {
  boardElement.innerHTML = "";
  board.forEach((value, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    if(value) cell.classList.add(value);
    cell.innerText = value;
    cell.addEventListener("click", () => handleMove(index));
    boardElement.appendChild(cell);
  });
}

function handleMove(index) {
  if (board[index] !== "" || gameOver) return;

  board[index] = currentPlayer;
  checkWinner();

  if (!gameOver) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusElement.innerText = `Player ${currentPlayer}'s turn`;
  }

  createBoard();
}

function checkWinner() {
  for (let pattern of winPatterns) {
    const [a,b,c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameOver = true;
      popupText.innerText = `🎉 Player ${board[a]} Wins!`;
      popup.style.display = "flex";
      return;
    }
  }

  if (board.every(cell => cell !== "")) {
    gameOver = true;
    popupText.innerText = "🤝 It's a Draw!";
    popup.style.display = "flex";
  }
}

function resetGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameOver = false;
  statusElement.innerText = "Player X's turn";
  createBoard();
}

function closePopup() {
  popup.style.display = "none";
  resetGame();
}

createBoard();

// Dark Mode
function toggleTheme() {
  document.body.classList.toggle("dark");

  const themeBtn = document.getElementById("themeBtn");
  if (document.body.classList.contains("dark")) {
    themeBtn.innerText = "Light Mode";
  } else {
    themeBtn.innerText = "Dark Mode";
  }
}
