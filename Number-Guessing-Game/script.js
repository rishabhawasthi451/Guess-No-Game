// Generate random number between 1 and 100
let randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;
let score = 100;

// Get HTML elements
const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const attemptsText = document.getElementById("attempts");
const scoreText = document.getElementById("score");
const message = document.getElementById("message");
const playAgainBtn = document.getElementById("playAgainBtn");


// Check button
checkBtn.addEventListener("click", function () {

    // Get user's guess
    let userGuess = Number(guessInput.value);

    // Empty input
    if (guessInput.value === "") {
        message.textContent = "⚠️ Please enter a number!";
        return;
    }

    // Number must be between 1 and 100
    if (userGuess < 1 || userGuess > 100) {
        message.textContent = "⚠️ Please enter a number between 1 and 100!";
        return;
    }

    // Increase attempts
    attempts++;

    attemptsText.textContent = "Attempts: " + attempts;

    // Correct answer
    if (userGuess === randomNumber) {

        message.textContent =
            "🎉 Congratulations! You guessed it!";

        scoreText.textContent = "Score: " + score;

        checkBtn.disabled = true;
        playAgainBtn.style.display = "block";

        return;
    }

    // Difference between guess and random number
    let difference = Math.abs(userGuess - randomNumber);

    // Reduce score
    score -= 5;

    if (score < 0) {
        score = 0;
    }

    scoreText.textContent = "Score: " + score;


    // Very close
    if (difference <= 5) {

        if (userGuess < randomNumber) {
            message.textContent = "🔥 Very close! Go higher!";
        } else {
            message.textContent = "🔥 Very close! Go lower!";
        }

    }

    // Close
    else if (difference <= 10) {

        if (userGuess < randomNumber) {
            message.textContent = "😊 Getting close! Go higher!";
        } else {
            message.textContent = "😊 Getting close! Go lower!";
        }

    }

    // Difference <= 20
    else if (difference <= 20) {

        if (userGuess < randomNumber) {
            message.textContent = "⬆️ Too low! Go higher!";
        } else {
            message.textContent = "⬇️ Too high! Go lower!";
        }

    }

    // Difference greater than 20
    else {

        if (userGuess < randomNumber) {
            message.textContent = "⬆️ Too low! Try again.";
        } else {
            message.textContent = "⬇️ Too high! Try again.";
        }
    }

    // Clear input
    guessInput.value = "";

    // Focus input
    guessInput.focus();
});


// Play Again button
playAgainBtn.addEventListener("click", function () {

    // Generate new number
    randomNumber = Math.floor(Math.random() * 100) + 1;

    // Reset values
    attempts = 0;
    score = 100;

    // Reset display
    attemptsText.textContent = "Attempts: 0";
    scoreText.textContent = "Score: 100";

    message.textContent = "🎮 Good luck!";

    // Enable check button
    checkBtn.disabled = false;

    // Hide play again button
    playAgainBtn.style.display = "none";

     // Clear input
    guessInput.value = "";

   

    // Focus input
    guessInput.focus();
});


// Press Enter to check the number
guessInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        checkBtn.click();
    }

});