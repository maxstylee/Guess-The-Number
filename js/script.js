const startBtn = document.getElementById('startBtn');
const secretNumberBox = document.getElementById('secretNumberBox');
const resetBtn = document.getElementById('resetBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const gameInput = document.getElementById('gameInput');
const gameMessage = document.querySelector('.game__message');

let targetNumber = null;


function startGame() {
    targetNumber = Math.trunc(Math.random() * 99) + 1;

    startBtn.classList.add('hidden');
    secretNumberBox.classList.remove('hidden');
    resetBtn.classList.remove('hidden'); 

    console.log(`თამაში დაიწყო! ჩაფიქრებულია: ${targetNumber}`);
}


function resetGame() {
    targetNumber = Math.trunc(Math.random() * 99) + 1;
    gameInput.value = '';
    
    const icon = resetBtn.querySelector('.icon');
    if (icon) {
        icon.classList.add('animate-spin');
        setTimeout(() => {
            icon.classList.remove('animate-spin');
        }, 500);
    }

    secretNumberBox.textContent = '?';
    secretNumberBox.style.background = '#374151'; 
    gameMessage.textContent = 'Start guessing...';
    
    playAgainBtn.classList.add('hidden');
    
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
    const guess = Number(gameInput.value);

    if (!gameInput.value) {
        gameMessage.textContent = '⛔ No number entered!';
        return; 
    }

    if (guess === targetNumber) {
        gameMessage.textContent = '🎉 Correct Number!';
        secretNumberBox.textContent = targetNumber; 
        secretNumberBox.style.background = '#22c55e'; 
        
        playAgainBtn.classList.remove('hidden');
    } 
    else if (guess < targetNumber) {
        gameMessage.textContent = '📈 Guess higher!';
        gameInput.value = ''; 
    } 
    else if (guess > targetNumber) {
        gameMessage.textContent = '📉 Guess lower!';
        gameInput.value = ''; 
    }
}