let playerScore = 0;
let computerScore = 0;
let bestOf5Mode = false;


function playGame(playerMove) {
    const randomNumber = Math.random();
    let computerMove = '';

    if (randomNumber < 1/3) {
    computerMove = 'Rock';
    } else if (randomNumber < 2/3) {
    computerMove = 'Paper';
    } else {
    computerMove = 'Scissors';
    }

    let result = '';

    if (playerMove === computerMove) {
    result = 'Draw';
    } else if (
    (playerMove === 'Rock' && computerMove === 'Scissors') ||
    (playerMove === 'Paper' && computerMove === 'Rock') ||
    (playerMove === 'Scissors' && computerMove === 'Paper')
    ) {
    result = 'You Win';
    playerScore++;
    } else {
    result = 'You Lose';
    computerScore++;
    }

    alert(`Opponent picked ${computerMove}. ${result}`);
    console.log(`Opponent picked ${computerMove}. ${result}`);

    // update scores
    document.getElementById("score").innerText =
    `Player: ${playerScore} | Computer: ${computerScore}`;

    // if player clicks best of 5
    if (bestOf5Mode) {
        if (playerScore === 3) {
            alert("Player Wins Best of 5!");
            reset(); // reset scores after game ends
            bestOf5Mode = false; // makes the best5 off
        } else if (computerScore === 3) {
            alert("Computer Wins Best of 5!");
            reset();
            bestOf5Mode = false;
        }
    }
}

// resets the scores
function reset() {
    playerScore = 0;
    computerScore = 0;

    document.getElementById("score").innerText =
    `Player: ${playerScore} | Computer: ${computerScore}`;
}

function best5() {
    bestOf5Mode = true; // enable best of 5
    reset(); // reset scores at start
    alert("Best of 5 started! First to 3 wins!");

}