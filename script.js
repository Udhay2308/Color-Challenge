// Elements
const startPage = document.getElementById('start-page');
const startBtn = document.getElementById('start-btn');
const levelPage = document.getElementById('level-page');
const levels = document.querySelectorAll('#levels button');
const randomPage = document.getElementById('random-page');
const mainColorBox = document.getElementById('main-color-box');
const sequencePage = document.getElementById('sequence-page');
const colorBoxesContainer = document.getElementById('color-boxes');
const resultPage = document.getElementById('result-page');
const resultText = document.getElementById('result-text');
const tryAgainBtn = document.getElementById('try-again-btn');
const levelsBtn = document.getElementById('levels-btn');

// Game State
let gameState = {
  timeInterval: 2500,
  colorSequence: [],
  shuffledColors: [],
  userSelections: [],
  countdown: 0,
  selectionStates: []
};

// Show only one page
function showPage(page) {
  [startPage, levelPage, randomPage, sequencePage, resultPage].forEach(p => p.classList.add('hidden'));
  page.classList.remove('hidden');
}

// Random color
function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 181);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
}

// Start button
startBtn.addEventListener('click', () => { showPage(levelPage); });

// Level selection
levels.forEach(button => {
  button.addEventListener('click', () => {
    gameState.timeInterval = parseInt(button.dataset.interval);
    resetGame();
    showPage(randomPage);
    showSequence();
  });
});

// Show sequence
function showSequence() {
  if (gameState.countdown >= 6) {
    prepareUserSelection();
    return;
  }
  const color = randomColor();
  gameState.colorSequence.push(color);
  mainColorBox.style.backgroundColor = color;
  gameState.countdown++;

  setTimeout(() => {
    mainColorBox.style.backgroundColor = '#adebad';
    setTimeout(showSequence, 1);
  }, gameState.timeInterval);
}

// Prepare user selection
function prepareUserSelection() {
  showPage(sequencePage);
  gameState.userSelections = [];
  colorBoxesContainer.innerHTML = '';
  gameState.shuffledColors = shuffleArray([...gameState.colorSequence]);
  gameState.selectionStates = new Array(6).fill(false);

  gameState.shuffledColors.forEach((color, idx) => {
    const box = document.createElement('div');
    box.classList.add('color-box');
    box.style.backgroundColor = color;
    box.dataset.idx = idx;
    box.addEventListener('click', () => toggleSelect(box, idx));
    colorBoxesContainer.appendChild(box);
  });
}

// Shuffle
function shuffleArray(array) {
  let m = array.length, t, i;
  while (m) {
    i = Math.floor(Math.random() * m--);
    t = array[m];
    array[m] = array[i];
    array[i] = t;
  }
  return array;
}

// Toggle select
function toggleSelect(box, idx) {
  if (!gameState.selectionStates[idx]) {
    if (gameState.userSelections.length >= 6) return;
    box.classList.add('selected');
    gameState.userSelections.push(gameState.shuffledColors[idx]);
    gameState.selectionStates[idx] = true;
  } else {
    box.classList.remove('selected');
    const colorToRemove = gameState.shuffledColors[idx];
    gameState.userSelections = gameState.userSelections.filter(c => c !== colorToRemove);
    gameState.selectionStates[idx] = false;
  }
  checkAnswer();
}

// Check answer
function checkAnswer() {
  if (gameState.userSelections.length === 6) {
    let correct = true;
    for (let i = 0; i < 6; i++) {
      if (gameState.userSelections[i] !== gameState.colorSequence[i]) {
        correct = false;
        break;
      }
    }
    showResult(correct);
  }
}

// Show result
function showResult(won) {
  resultText.textContent = won ? "Yes, You got it right!" : "No, You're wrong..";
  showPage(resultPage);
}

// Reset
function resetGame() {
  gameState.colorSequence = [];
  gameState.shuffledColors = [];
  gameState.userSelections = [];
  gameState.countdown = 0;
  gameState.selectionStates = [];
  mainColorBox.style.backgroundColor = '#adebad';
  colorBoxesContainer.innerHTML = '';
}

// Try Again
tryAgainBtn.addEventListener('click', () => {
  resetGame();
  showPage(randomPage);
  showSequence();
});

// Levels
levelsBtn.addEventListener('click', () => {
  resetGame();
  showPage(levelPage);
});

// Initial page
showPage(startPage);