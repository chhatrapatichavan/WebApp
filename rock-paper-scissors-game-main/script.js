let userScore = 8;
let compScore = 14;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const resultDetail = document.querySelector("#result-detail");
const resultCard = document.querySelector("#result-card");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const playAgainButton = document.querySelector("#play-again");

// Generate Computer Choice
const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

// Draw Game
const drawGame = () => {
    msg.innerText = "Game was Draw. Play again.";
    resultDetail.innerText = "You both chose the same move.";
    resultCard.className = "result-card is-draw";
};

// Show Winner
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = "You Win!";
        resultDetail.innerText = `${userChoice} beats ${compChoice}.`;
        resultCard.className = "result-card is-win";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = "You Lose!";
        resultDetail.innerText = `${compChoice} beats ${userChoice}.`;
        resultCard.className = "result-card is-loss";
    }
};

// Play Game
const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
};

// Click Event
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.id;
        playGame(userChoice);
    });
});

// Return to the ready state without changing the running score.
playAgainButton.addEventListener("click", () => {
    msg.innerText = "Ready when you are";
    resultDetail.innerText = "Choose rock, paper, or scissors to begin.";
    resultCard.className = "result-card is-draw";
});
