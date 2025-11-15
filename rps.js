function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomChoiceIndex = Math.floor(Math.random() * 3);
  console.log("Computer chose ", choices[randomChoiceIndex]);

  return choices[randomChoiceIndex];
}

function getHumanChoice() {
  const humanChoice = prompt("Choose between 'Rock, Paper and Scissors'");
  console.log("User chose ", humanChoice);
  return humanChoice;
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
    console.log("Human won");
    return "human";
  } else {
    console.log("Computer won");
    return "computer";
  }
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  for (let round = 0; round < 5; round++) {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    const result = playRound(humanChoice, computerChoice);

    if (result == "human") {
      humanScore++;
      console.log("Human wins this round");
    } else if (result == "computer") {
      computerScore++;
      console.log("Computer wins this round");
    }
  }

  if (humanScore > computerScore) {
    console.log("Human wins the game");
    return "Human wins this game";   
  } else if (humanScore === computerScore) {
    console.log("Game is a draw");
    
    return "It is a draw"
  } else {
    console.log("Computer wins this game");
    
    return "Computer wins"
  }
}

playGame()