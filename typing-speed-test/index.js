const sentences = [
  "the quick brown fox jumps over the lazy dog",
  "practice makes progress not just perfection",
  "javascript turns static pages into interactive apps",
  "always plan your state and events before writing code",
  "a clean function does one job and does it well",
  "small bugs hide in the places you forgot to check",
  "reading error carefully saves hours of guessing",
  "consistent practice beats marathon coding sessions",
  "good code reads like clear prose not a secret puzzle",
  "backspacing fixes but accuracy tracks the mistake",
  "start with the simplest that works then improve it",
  "every developer started by typing their first log",
  "keep your logic pure so it is easy to test and reuse",
  "the timer starts once right on your first keypress",
  "when you feel stuck step back and trace the data flow"
];

let currentSentence;
let timer;

function startGame() {
  document.querySelector(".input").innerHTML = "";
  let random = Math.floor(Math.random() * sentences.length);
  for (let i = 0; i < sentences[random].length; i++) {
    document.querySelector(".input").innerHTML += `<span>${sentences[random][i]}</span>`
  }
  currentSentence = sentences[random];
};

startGame();
let mistakes = 0;

function matchInput() {
  let text = document.querySelector(".user-input").value;
  let spans = document.querySelectorAll(".input>span");
  spans.forEach(span => span.style.color = "white");
  for (let i = 0; i < text.length; i++) {
    console.log(text, text[i], currentSentence[i]);
    if (currentSentence[i] !== text[i]) {
      spans[i].style.color = "red";
      mistakes++;
    } else {
      spans[i].style.color = "green";
    }
  }
  if (text === currentSentence) {
    document.querySelector(".user-input").removeEventListener("input", matchInput);
    let newTimer = Date.now() - timer;
    let min = newTimer / 1000 / 60;
    document.querySelector(".wpm").textContent = Math.round((text.length / 5) / min);
    document.querySelector(".accuracy").textContent = Math.round(((text.length - mistakes) / text.length) * 100);
  }
}

function startTyping() {
  timer = Date.now();
  document.querySelector(".user-input").addEventListener("input", matchInput);
}