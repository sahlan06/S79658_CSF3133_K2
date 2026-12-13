
// Game Scores and Results
let wins = 0;
let losses = 0;
let draws = 0;

let results = [];
let gameStarted = false;
let playerName = "";


// 1. START GAME FUNCTION
function startGame() {

    const nameInput = document.getElementById("playerName");

    playerName = nameInput.value.trim();

    // Check if name is empty
    if (playerName === "") {

        alert("Please enter your name.");

        return;
    }

    gameStarted = true;

    // Display welcome message
    document.getElementById("welcome").innerHTML =
        "Welcome, " + playerName + "!";

    // Display start date and time
    document.getElementById("startTime").innerHTML =
        "Game start time: " + new Date();

    document.getElementById("summary").innerHTML = "";

    document.getElementById("result").innerHTML =
        "Choose Rock, Paper or Scissors to play!";
}


// 2. GET COMPUTER CHOICE FUNCTION
function getComputerChoice() {

    const choices = ["rock", "paper", "scissors"];

    const randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}


// 3. PLAY ROUND FUNCTION
function playRound(playerChoice) {

    // Check if game has started
    if (!gameStarted) {

        alert("Click Start Game first.");

        return;
    }

    const computerChoice = getComputerChoice();

    let roundResult = "";

    // Decide the winner
    if (playerChoice === computerChoice) {

        roundResult = "Draw";
        draws++;

    } else if (

        (playerChoice === "rock" &&
         computerChoice === "scissors") ||

        (playerChoice === "scissors" &&
         computerChoice === "paper") ||

        (playerChoice === "paper" &&
         computerChoice === "rock")

    ) {

        roundResult = "Win";
        wins++;

    } else {

        roundResult = "Lose";
        losses++;
    }


    // Change player image to JPEG
    // Change player image
document.getElementById("playerImage").src =
    "rps_" + playerChoice + ".jpeg";

// Change computer image
document.getElementById("computerImage").src =
    "rps_" + computerChoice + ".jpeg";


    // Display player and computer choices
    document.getElementById("playerChoice").innerHTML =
        playerChoice;

    document.getElementById("computerChoice").innerHTML =
        computerChoice;


    // Display result and change colour
    const resultElement = document.getElementById("result");

    resultElement.innerHTML = roundResult + "!";

    resultElement.className = roundResult.toLowerCase();


    // Store result in array
    results.push(roundResult);


    // Update scoreboard
    document.getElementById("wins").innerHTML = wins;

    document.getElementById("losses").innerHTML = losses;

    document.getElementById("draws").innerHTML = draws;


    // Add new row to history table
    const historyTable = document.getElementById("history");

    const roundNumber = results.length;

    historyTable.innerHTML +=
        "<tr>" +
        "<td>" + roundNumber + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td class='" + roundResult.toLowerCase() + "'>" +
        roundResult +
        "</td>" +
        "</tr>";
}


// 4. SHOW SUMMARY FUNCTION
function showSummary() {

    if (!gameStarted) {

        alert("Click Start Game first.");

        return;
    }

    let totalWins = 0;

    // Count wins using a for loop
    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {

            totalWins++;
        }
    }

    // Calculate total rounds
    const totalRounds = results.length;

    let winPercentage = 0;

    if (totalRounds > 0) {

        winPercentage = Math.round(
            (totalWins / totalRounds) * 100
        );
    }

    // Display summary
    document.getElementById("summary").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + winPercentage + "%.";
}


// 5. RESET GAME FUNCTION
function resetGame() {

    // Reset scores
    wins = 0;
    losses = 0;
    draws = 0;

    // Empty results array
    results = [];

    gameStarted = false;
    playerName = "";

    // Clear player name
    document.getElementById("playerName").value = "";

    // Clear welcome message
    document.getElementById("welcome").innerHTML = "";

    // Reset start time
    document.getElementById("startTime").innerHTML =
        "Game start time: Not started";

    // Reset scoreboard
    document.getElementById("wins").innerHTML = 0;

    document.getElementById("losses").innerHTML = 0;

    document.getElementById("draws").innerHTML = 0;

    // Clear history table
    document.getElementById("history").innerHTML = "";

    // Clear result message
    document.getElementById("result").innerHTML =
        "Make your first move!";

    document.getElementById("result").className = "";

    // Clear summary
    document.getElementById("summary").innerHTML = "";

    // Reset images to JPEG files
    document.getElementById("playerImage").src = "rps_rock.jpeg";

document.getElementById("computerImage").src = "rps_rock.jpeg";

    // Reset image descriptions
    document.getElementById("playerImage").alt = "Your choice";

    document.getElementById("computerImage").alt =
        "Computer choice";

    // Reset choice text
    document.getElementById("playerChoice").innerHTML =
        "Waiting for choice";

    document.getElementById("computerChoice").innerHTML =
        "Waiting for choice";
}
