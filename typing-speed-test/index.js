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

function startGame() {
  let random = Math.floor(Math.random() * sentences.length);
  document.querySelector(".input").textContent = sentences[random];
};