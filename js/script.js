const startBtn = document.getElementById("startBtn");
const secretNumberBox = document.getElementById("secretNumberBox");
const resetBtn = document.getElementById("resetBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const gameInput = document.getElementById("gameInput");
const gameMessage = document.querySelector(".game__message");

let targetNumber = null;
let tries = 7;
const totalTries = 7;
let gameOver = false;

function startGame() {
  targetNumber = Math.trunc(Math.random() * 99) + 1;
  tries = 7;
  gameOver = false;

  startBtn.classList.add("hidden");
  secretNumberBox.classList.remove("hidden");
  resetBtn.classList.remove("hidden");
  playAgainBtn.classList.add("hidden");

  gameInput.value = "";
  secretNumberBox.textContent = "?";
  secretNumberBox.style.background = "#374151";
  const triesLeftEl = document.getElementById("triesLeft");
  const totalTriesEl = document.getElementById("totalTries");
  if (triesLeftEl) triesLeftEl.textContent = tries;
  if (totalTriesEl) totalTriesEl.textContent = totalTries;
  gameMessage.textContent = "Start guessing...";

  console.log(`თამაში დაიწყო! ჩაფიქრებულია: ${targetNumber}`);
}

function resetGame() {
  targetNumber = Math.trunc(Math.random() * 99) + 1;
  tries = 7;
  gameOver = false;
  gameInput.value = "";

  const icon = resetBtn.querySelector(".icon");
  if (icon) {
    icon.classList.add("animate-spin");
    setTimeout(() => {
      icon.classList.remove("animate-spin");
    }, 500);
  }

  secretNumberBox.textContent = "?";
  secretNumberBox.style.background = "#374151";
  gameMessage.textContent = "Start guessing...";

  playAgainBtn.classList.add("hidden");
  const triesLeftEl = document.getElementById("triesLeft");
  const totalTriesEl = document.getElementById("totalTries");
  if (triesLeftEl) triesLeftEl.textContent = tries;
  if (totalTriesEl) totalTriesEl.textContent = totalTries;

  console.log(`რიცხვი შეიცვალა! ახალი რიცხვია: ${targetNumber}`);
}

function appendNumber(num) {
  if (gameInput.value.length < 2) {
    gameInput.value += num;
  }
}

function deleteNumber() {
  gameInput.value = gameInput.value.slice(0, -1);
}

function checkGuess() {
  if (gameOver) return;

  const guess = Number(gameInput.value);

  if (!gameInput.value) {
    gameMessage.textContent = "⛔ No number entered!";
    return;
  }

  if (guess === targetNumber) {
    gameMessage.textContent = "🎉 Correct Number!";
    secretNumberBox.textContent = targetNumber;
    secretNumberBox.style.background = "#22c55e";
    playAgainBtn.classList.remove("hidden");
    gameOver = true;
    return;
  }

  // wrong guess
  tries -= 1;
  const triesLeftEl = document.getElementById("triesLeft");
  if (triesLeftEl) triesLeftEl.textContent = tries;

  if (tries <= 0) {
    gameMessage.textContent = "💥 You lost the game!";
    secretNumberBox.textContent = targetNumber;
    secretNumberBox.style.background = "#ef4444";
    playAgainBtn.classList.remove("hidden");
    gameOver = true;
    return;
  }

  if (guess < targetNumber) {
    gameMessage.textContent = "📈 Guess higher!";
    gameInput.value = "";
  } else if (guess > targetNumber) {
    gameMessage.textContent = "📉 Guess lower!";
    gameInput.value = "";
  }
}
