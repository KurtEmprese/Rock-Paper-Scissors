// load scoreboard
let score = JSON.parse(localStorage.getItem('score')) || {
  playerScore: 0,
  computerScore: 0,
  draw: 0
};
let bestOf5Mode = false;
let history = loadHistory();

// update scoreboard when page loads
updateScore();
renderHistory();

function playGame(playerMove) {
  const randomNumber = Math.random();
  let computerMove = "";

  if (randomNumber < 1 / 3) {
    computerMove = "Rock";
  } else if (randomNumber < 2 / 3) {
    computerMove = "Paper";
  } else {
    computerMove = "Scissors";
  }

  let result = "";

  if (playerMove === computerMove) {
    result = "Draw";
    score.draw++;
  } else if (
    (playerMove === "Rock" && computerMove === "Scissors") ||
    (playerMove === "Paper" && computerMove === "Rock") ||
    (playerMove === "Scissors" && computerMove === "Paper")
  ) {
    result = "You Win";
    score.playerScore++;
  } else {
    result = "You Lose";
    score.computerScore++;
  }

  alert(`Opponent picked ${computerMove}. ${result}`);
  console.log(`Opponent picked ${computerMove}. ${result}`);

  history.push({playerMove: `${playerMove}`, computerMove: `${computerMove}`, result: `${result}`});

  // update scoreboard + save
  updateScore();
  renderHistory();
  saveHistory()

  // if player clicks best of 5
  if (bestOf5Mode) {
    if (score.playerScore === 3) {
      alert("Player Wins Best of 5!");
      reset(); // reset scores after game ends
      bestOf5Mode = false; // makes the best5 off
    } else if (score.computerScore === 3) {
      alert("Computer Wins Best of 5!");
      reset();
      bestOf5Mode = false;
    }
  }
}

// resets the scores
function reset() {
  score = { playerScore: 0, computerScore: 0, draw: 0 };
  history = [];
  updateScore();
  renderHistory();
}

function best5() {
  bestOf5Mode = true; // enable best of 5
  reset(); // reset scores at start
  alert("Best of 5 started! First to 3 wins!");
}

//display match history
function renderHistory() {
  let historyHTML = '';

  for (let i = 0; i < history.length; i++) {
    const historyObject = history[i];
    const {playerMove, computerMove, result} = historyObject;
    const html = `<div>${result}</div> <div>Player ${playerMove} vs ${computerMove} Computer</div>`;
    historyHTML += html;
  }

  document.querySelector('.js-history').innerHTML = historyHTML;

}

// update scoreboard and save in local storage
function updateScore() {
  document.getElementById("score").innerText =
    `Player: ${score.playerScore} | Computer: ${score.computerScore} | Draw: ${score.draw}`;
  localStorage.setItem("score", JSON.stringify(score));
}

function loadHistory() {
   const savedHistory = localStorage.getItem('history');
  return savedHistory ? JSON.parse(savedHistory) : [];
}

function saveHistory() {
  localStorage.setItem('history', JSON.stringify(history));
}