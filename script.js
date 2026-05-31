let Randomnumber = parseInt(Math.random() * 100 + 1);
// console.log(Randomnumber);
const Userinput = document.querySelector("#guessField");
const Submit = document.querySelector("#subt");
const Guessslot = document.querySelector(".guesses");
const Remaining = document.querySelector(".lastResult");
const lowOrHi = document.querySelector(".lowOrHi");
const Startover = document.querySelector(".resultParas");

const p = document.createElement("p");

let previousguess = [];
let newguess = 1;

const Playgame = true;

if (Playgame) {
  Submit.addEventListener("click", function (e) {
    e.preventDefault();
    const guess = parseInt(Userinput.value);
    validguess(guess);
  });
}

function validguess(guess) {
  if (isNaN(guess)) {
    alert("Please enter a valid number");
  } else if (guess < 1) {
    alert("Please enter a number more than 1");
  } else if (guess > 100) {
    alert("please enter a number smaller than 100");
  } else {
    previousguess.push(guess);

    if (newguess === 11) {
      displayguess(guess);
      displaymessage(`Game over, your random number was ${Randomnumber}`);
      Endgame();
    } else {
      displayguess(guess);
      checkguess(guess);
    }
  }
}

function checkguess(guess) {
  if (guess === Randomnumber) {
    displaymessage(`your entered is right`);
  } else if (guess > Randomnumber) {
    displaymessage(`Your entered is too high from random number`);
  } else if (guess < Randomnumber) {
    displaymessage(`Your entered is too low from random number`);
  }
}

function displayguess(guess) {
  ((Userinput.value = ""), (Guessslot.innerHTML += `${guess},`));
  newguess++;
  Remaining.innerHTML = `${11 - newguess}`;
}

function displaymessage(message) {
  lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

function Endgame() {
  Userinput.value = "";
  Userinput.setAttribute("disabled", "");
  p.classList.add("button");
  p.innerHTML = `<h2 id='newgame'>Start new game</h2>`;
  Startover.appendChild(p);
  Playgame = false;
  Newgame();
}

function Newgame() {
  const newgamebutton = document.querySelector("#newgame");
  newgamebutton.addEventListener("click", function (e) {
    Randomnumber = parseInt(Math.random() * 100 + 1);
    previousguess = [];
    newguess = 1;
    Guessslot.innerHTML = "";
    Remaining.innerHTML = `${11 - newguess}`;
    Userinput.removeAttribute("disabled");
    Startover.removechild(p);

    Playgame = true;
  });
}











