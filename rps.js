let roundCount = 0;
let humanScore = 0;
let computerScore = 0;

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const content = document.querySelector("#content");
const resetBtn = document.querySelector("#reset");

const roundResult = document.createElement("p");
const scoreBoard = document.createElement("p");
const finalResult = document.createElement("h3");

content.appendChild(roundResult);
content.appendChild(scoreBoard);
content.appendChild(finalResult);

function updateUi() {
  scoreBoard.textContent = `Score → Human: ${humanScore} | Computer: ${computerScore} | Round: ${roundCount}/5`;
}

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomChoiceIndex = Math.floor(Math.random() * 3);
  console.log("Computer chose ", choices[randomChoiceIndex]);

  return choices[randomChoiceIndex];
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("It is a tie.");
    return "Tie";
  } else if (
    (humanChoice == "scissors" && computerChoice == "paper") ||
    (humanChoice == "paper" && computerChoice == "rock") ||
    (humanChoice == "rock" && computerChoice == "scissors")
  ) {
    console.log("Human won this round");
    return "human";
  } else {
    return "computer";
  }
}

function playGame(humanChoice) {
  if (roundCount >= 5) return;

  const computerChoice = getComputerChoice();
  const result = playRound(humanChoice, computerChoice);

  roundCount++;

  if (result == "human") {
    humanScore++;
    roundResult.textContent = `Round ${roundCount}: You win! ${humanChoice} beats ${computerChoice}`;
  } else if (result == "computer") {
    computerScore++;
    roundResult.textContent = `Round ${roundCount}: Computer wins! ${computerChoice} beats ${humanChoice}`;
  } else roundResult.textContent =`Round ${roundCount}: It's a tie!`

  if (roundCount === 5) {

    if (humanScore > computerScore) {
      finalResult.textContent = "Human wins the game!";
    } else if (computerScore > humanScore) {
      finalResult.textContent = "Computer wins the game!";
    } else {
      finalResult.textContent = "The game is a tie!";
    }

    updateUi()
  }
}


function resetGame() {
  roundCount = 0;
  humanScore = 0;
  computerScore = 0;

  roundResult.textContent = "";
  scoreBoard.textContent = "";
  finalResult.textContent = "";

  console.log("Game restarted!");
}

rockBtn.addEventListener("click", () => playGame("rock"));
paperBtn.addEventListener("click", () => playGame("paper"));
scissorsBtn.addEventListener("click", () => playGame("scissors"));
resetBtn.addEventListener("click", resetGame);
