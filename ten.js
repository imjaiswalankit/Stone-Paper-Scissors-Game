let userScore = 0;
let CompScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
  //rock , paper, choice
  const options =["rock", "paper", "scissors"];
  //r.p.s ko array mein fix coz math random number ko idx mein change kar skte but string mein no posstibe
  //math.random() use se point mein number and jitne se multipy usse 1 digit kamm tak val prapt
//math.floor() use se whole nummber find
  const ranIdx = Math.floor(Math.random() *3);
  return options[ranIdx];
};

const drawGame = () => {
    // console.log("Game was Draw");
         msg.innerText = "Game Was Draw!";
        msg.style.backgroundColor = "#081b31";


};

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        CompScore++;
        compScorePara.innerText = CompScore;
       msg.innerText = `You lost! ${compChoice} beats your ${userChoice}`;
      msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    // console.log("user choice =", userChoice);
    //generate computer choice ->
    const compChoice = genCompChoice();
// console.log("comp choice =" ,compChoice);

if(userChoice === compChoice){
    //draw
    drawGame();
} else {
     let userWin = true; //track ki user win kar raha ya nhi 1st mein true asume user win h
  if(userChoice === "rock") {
    //scissors , paper 
    userWin = compChoice === "paper" ? false : true;
  } else if(userChoice === "paper") {
    //rock , scissors
  userWin = compChoice === "scissors" ? false : true;
} else {
    //rock. paper 
  userWin =  compChoice === "rock" ? false : true;
 }
showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id");
     playGame(userChoice);
    });
});