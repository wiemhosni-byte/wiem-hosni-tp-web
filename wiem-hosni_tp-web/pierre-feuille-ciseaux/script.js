
const choiceButtons = document.querySelectorAll(".choice");

const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");

const playerChoiceElement = document.getElementById("playerChoice");
const computerChoiceElement = document.getElementById("computerChoice");

const resultElement = document.getElementById("result");
const winnerElement = document.getElementById("winner");

const resetBtn = document.getElementById("resetBtn");


let playerScore = 0;
let computerScore = 0;

const choices = ["pierre", "feuille", "ciseaux"];


function playGame(playerChoice) {

    if (playerScore >= 5 || computerScore >= 5) {
        return;
    }


    const randomIndex = Math.floor(Math.random() * choices.length);
    const computerChoice = choices[randomIndex];

    playerChoiceElement.textContent =
        "Votre choix : " + playerChoice;

    computerChoiceElement.textContent =
        "Choix ordinateur : " + computerChoice;


    if (playerChoice === computerChoice) {

        resultElement.textContent = "Match nul !";

    } else if (
        (playerChoice === "pierre" && computerChoice === "ciseaux") ||
        (playerChoice === "feuille" && computerChoice === "pierre") ||
        (playerChoice === "ciseaux" && computerChoice === "feuille")
    ) {

        resultElement.textContent = "Vous avez gagné cette manche !";
        playerScore++;

    } else {

        resultElement.textContent = "L'ordinateur a gagné cette manche !";
        computerScore++;
    }


    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;


    if (playerScore === 5) {

        winnerElement.textContent = "Félicitations ! Vous avez gagné le jeu !";
        disableChoices();

    } else if (computerScore === 5) {

        winnerElement.textContent = "L'ordinateur a gagné le jeu !";
        disableChoices();
    }
}


function disableChoices() {

    choiceButtons.forEach(function (button) {
        button.disabled = true;
    });
}


function resetGame() {

    playerScore = 0;
    computerScore = 0;

    playerScoreElement.textContent = 0;
    computerScoreElement.textContent = 0;

    playerChoiceElement.textContent = "Votre choix : -";
    computerChoiceElement.textContent = "Choix ordinateur : -";

    resultElement.textContent = "Faites votre choix !";
    winnerElement.textContent = "";

    choiceButtons.forEach(function (button) {
        button.disabled = false;
    });
}


choiceButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);
    });
});


resetBtn.addEventListener("click", resetGame);
