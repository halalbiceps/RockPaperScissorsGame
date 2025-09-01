let score = JSON.parse(localStorage.getItem('score')) || {wins: 0, losses: 0, ties: 0};
displayScore();

let isAutoPlaying = false;
let intervalId;
const autoPlayBtn = document.querySelector('.js-auto-play-btn');

function autoPlay() {
  isAutoPlaying = !isAutoPlaying; // toggle
  autoPlayBtn.textContent = isAutoPlaying ? 'Stop Playing' : 'Auto Play';
  if (isAutoPlaying) {
    intervalId = setInterval(() => {
      const playerMove = generateCompMove();
      playGame(playerMove);
    }, 1000);
  } else {
    clearInterval(intervalId);
  }
}

autoPlayBtn.addEventListener('click', () => autoPlay());

document.querySelector('.js-reset').addEventListener('click', () => {
  if (confirm("Are you sure you want to reset the score?")) {
    localStorage.removeItem("score");
    score = {wins: 0, losses: 0, ties: 0};
    displayScore();
  }
});

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') playGame('Rock');
  else if (event.key === 'p') playGame('Paper');
  else if (event.key === 's') playGame('Scissors');
  else if (event.key === 'a') autoPlay();
});

const moves = ["Rock", "Paper", "Scissors"];
moves.forEach(move => {
  document.querySelector(`.${move.toLowerCase()}`).addEventListener('click', () => playGame(move));
});

function generateCompMove() {
  const randomIndex = Math.floor(Math.random() * 3);
  return moves[randomIndex];
}

function playGame(playerMove) {
  const compMove = generateCompMove();
  const result = getResult(playerMove, compMove);

  if (result === 'You won.') score.wins += 1;
  else if (result === 'You lost.') score.losses += 1;
  else if (result === 'It is a tie.') score.ties += 1;

  localStorage.setItem('score', JSON.stringify(score));
  updateResult(result);
  updateMoves(playerMove, compMove);
  displayScore();
}

function displayScore() {
  document.querySelector('.js-score').innerHTML = `Score - wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`;
}

function getResult(playerMove, compMove) {
  if (playerMove === compMove) return 'It is a tie.';
  if (
    (playerMove === 'Rock' && compMove === 'Scissors') ||
    (playerMove === 'Paper' && compMove === 'Rock') ||
    (playerMove === 'Scissors' && compMove === 'Paper')
  ) return 'You won.';
  else return 'You lost.';
}

function updateResult(result) {
  document.querySelector('.js-result').textContent = `Result: ${result}`;
}

function updateMoves(playerMove, compMove) {
  document.querySelector('.js-moves').textContent = `Moves: You chose ${playerMove} and computer chose ${compMove}.`;
  document.querySelector(".move-imgs").innerHTML = `<img class="move-img" src="images/${playerMove}.png" alt="You"><img class="move-img" src="images/${compMove}.png" alt="Computer"><p class="span-1"></p>`;
}
