
// Generate random number between 1 and 100
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attemptsLeft = 5;

const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const feedback = document.getElementById("feedback");
const guessesLeft = document.getElementById("guessesLeft");

// Helper to set feedback text + style
function setFeedback(type, text) {
  feedback.classList.remove("success", "error", "warning");
  if (type) feedback.classList.add(type);
  feedback.textContent = text;
}
// Initial message
guessesLeft.textContent = `Attempts left: ${attemptsLeft}`;

submitBtn.addEventListener("click", function () {
  const userGuess = Number(guessInput.value);

  if (!userGuess || userGuess < 1 || userGuess > 100) {
    setFeedback("warning", "Please enter a number between 1 and 100.");
    return;
  }

  attemptsLeft--;

  if (userGuess === randomNumber) {
    setFeedback("success", `🎉 Correct! The number was ${randomNumber}.`);
    submitBtn.disabled = true;
    guessInput.disabled = true;
  } else if (attemptsLeft === 0) {
    setFeedback("error", `❌ Game over! The number was ${randomNumber}.`);
    submitBtn.disabled = true;
    guessInput.disabled = true;
  } else {
    if (userGuess < randomNumber) {
      setFeedback("warning", "Too low! Try again.");
    } else {
      setFeedback("warning", "Too high! Try again.");
    }
    guessesLeft.textContent = `Attempts left: ${attemptsLeft}`;
    guessInput.value = "";
    guessInput.focus();
  }
});

const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", function () {
  attemptsLeft = 5;
  randomNumber = Math.floor(Math.random() * 100) + 1;
  feedback.classList.remove("success", "error", "warning");
  feedback.textContent = "";
  guessesLeft.textContent = `Attempts left: ${attemptsLeft}`;
  guessInput.disabled = false;
  submitBtn.disabled = false;
  guessInput.value = "";
  guessInput.focus();
});
