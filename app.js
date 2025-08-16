let userScore = 0;
let compScore = 0;
let msg = document.querySelector("#msg");

let allChoices = document.querySelectorAll(".image-div");

getUserChoice();

function getUserChoice() {
  allChoices.forEach((choice) => {
    choice.addEventListener("click", () => {
      let userChoice = choice.getAttribute("id");
      playGame(userChoice);
    });
  });
}

function playGame(userChoice) {
  // console.log(userChoice);
  let compChoice = genCompChoice();
  // console.log(compChoice);

  if (userChoice === compChoice) {
    draw();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "rock" ? true : false;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }

    showWinner(userWin, userChoice, compChoice);
  }
}

function genCompChoice() {
  index = Math.floor(Math.random() * 3);
  let arr = ["rock", "paper", "scissor"];
  return arr[index];
}

function showWinner(userWin, userChoice, compChoice) {
  if (userWin === true) {
    userScore++;
    document.querySelector("#userScore").innerText = userScore;
    msg.innerText = `You Won! ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    document.querySelector("#compScore").innerText = compScore;
    msg.innerText = `You lose! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
}

const draw = () => {
  msg.innerText = "Draw! You both choose Same option";
  msg.style.backgroundColor = "#363533";
};
