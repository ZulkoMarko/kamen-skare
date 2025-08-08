const possibleChoices = document.querySelectorAll(".choice");
const result = document.getElementById("result");
let player;
let numP = document.getElementById("numP");
let numC = document.getElementById("numC");
let playerScore = 0;
let pcScore = 0;

possibleChoices.forEach((choice) => {
  choice.addEventListener("click", (e) => {
    player = e.target.id;

    game();
  });
});

function game() {
  stop();
  let options = ["rock", "paper", "scissors"];
  let oneOption = options[Math.floor(Math.random() * 3)];
  let outcome;
  if (player == "rock" && oneOption == "scissors") {
    outcome = "player";
  } else if (player == "paper" && oneOption == "rock") {
    outcome = "player";
  } else if (player == "scissors" && oneOption == "paper") {
    outcome = "player";
  } else if (oneOption == "rock" && player == "scissors") {
    outcome = "pc";
  } else if (oneOption == "paper" && player == "rock") {
    outcome = "pc";
  } else if (oneOption == "scissors" && player == "paper") {
    outcome = "pc wins";
  } else {
    outcome = "tie";
  }
  result.textContent = `outcome:${outcome} `;

  if (outcome == "player") {
    playerScore++;
    numP.innerText = `Player: ${playerScore}`;
    document.body.style.backgroundColor = "green";
  } else if (outcome == "pc") {
    pcScore++;
    numC.innerText = `PC: ${pcScore}`;
    document.body.style.backgroundColor = "tomato";
  } else {
    document.body.style.backgroundColor = "white";
  }
  stop();
}
function stop() {
  if (playerScore == 3 || pcScore == 3) {
    playerScore = 0;
    pcScore = 0;
    numP.innerText = "player: 0";
    numC.innerText = "PC: 0";
    result.textContent = "play again!";
  }
}
