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
let timer = null;
let prevLen = 0;
let mistakes = 0;
let keystrokes = 0;

// when use clicks restart button every thing will initialized
function startGame() {
  mistakes = 0;
  keystrokes = 0;
  prevLen = 0;
  timer = null;
  document.querySelector(".input").innerHTML = "";
  let random = Math.floor(Math.random() * sentences.length);
  for (let i = 0; i < sentences[random].length; i++) {
    document.querySelector(".input").innerHTML += `<span>${sentences[random][i]}</span>`
  }
  currentSentence = sentences[random];
  document.querySelector(".user-input").disabled = false;
  document.querySelector(".user-input").value = "";
  document.querySelector(".wpm").textContent = localStorage.getItem("wpm") || "00";
};

// every thing initialized on first and every refresh
startGame();

// every time on input check the input with current sentence
function matchInput() {
  let text = document.querySelector(".user-input").value;
  let spans = document.querySelectorAll(".input>span");

  // keep the track of total key strokes being added and mistakes
  if (text.length > prevLen) {
    let lastInd = text.length - 1;
    keystrokes++;
    if (currentSentence[lastInd] !== text[lastInd]) {
      mistakes++;
    }
  }
  prevLen = text.length;

  // change the color of alphabet accordingly
  spans.forEach(span => span.style.color = "white");
  for (let i = 0; i < text.length; i++) {
    if (currentSentence[i] !== text[i]) {
      spans[i].style.color = "red";
    } else {
      spans[i].style.color = "green";
    }
  }

  // calculate accuracy and WPM when sentence ends & disable input
  if (text === currentSentence) {
    document.querySelector(".user-input").removeEventListener("input", matchInput);
    document.querySelector(".user-input").disabled = true;
    document.querySelector(".accuracy").textContent = Math.round(((keystrokes - mistakes) / keystrokes) * 100);
    let newTimer = Date.now() - timer;
    let min = newTimer / 1000 / 60;
    let currentWpm = Math.round((text.length / 5) / min);
    let bestWpm = Number(localStorage.getItem("wpm") || 0);
    if (currentWpm > bestWpm) {
      localStorage.setItem("wpm", currentWpm);
    }
    document.querySelector(".wpm").textContent = localStorage.getItem("wpm");
  }
}

// timer starts, when user focus on input field
function startTyping() {
  if (!timer) timer = Date.now();
  document.querySelector(".user-input").addEventListener("input", matchInput);
}