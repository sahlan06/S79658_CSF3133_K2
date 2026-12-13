
// 1. QUESTIONS ARRAY
const questions = [
    {
        question: "Which language is used to make web pages interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which tag is used to create a paragraph in HTML?",
        options: ["<h1>", "<p>", "<div>", "<br>"],
        answer: "<p>"
    },
    {
        question: "Which CSS property changes text colour?",
        options: ["background", "font-size", "color", "style"],
        answer: "color"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "//", "##", "**"],
        answer: "//"
    },
    {
        question: "Which function displays a message box?",
        options: ["alert()", "print()", "display()", "message()"],
        answer: "alert()"
    },
    {
        question: "Which HTML attribute is used to specify an image source?",
        options: ["href", "src", "link", "alt"],
        answer: "src"
    },
    {
        question: "Which keyword declares a variable that can be changed?",
        options: ["const", "let", "fixed", "static"],
        answer: "let"
    },
    {
        question: "Which event occurs when a user clicks a button?",
        options: ["onchange", "onload", "onclick", "onhover"],
        answer: "onclick"
    },
    {
        question: "Which method selects an element using its ID?",
        options: [
            "getElementById()",
            "getElementByClass()",
            "selectElement()",
            "findID()"
        ],
        answer: "getElementById()"
    }
];


// 2. QUIZ VARIABLES
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let timeLeft = 15;
let timerInterval;
let answerSubmitted = false;


// 3. HTML ELEMENTS
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-btn");
const submitButton = document.getElementById("submit-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const questionCount = document.getElementById("question-count");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const feedback = document.getElementById("feedback");

const timeDisplay = document.getElementById("time-left");
const progressBar = document.getElementById("progress-bar");

const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const footerScore = document.getElementById("footer-score");


// 4. SHUFFLE QUESTIONS FUNCTION
function shuffleQuestions() {

    shuffledQuestions = [...questions];

    for (let i = shuffledQuestions.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffledQuestions[i], shuffledQuestions[randomIndex]] =
        [shuffledQuestions[randomIndex], shuffledQuestions[i]];
    }
}


// 5. START TIMER FUNCTION
function startTimer() {

    clearInterval(timerInterval);

    timeLeft = 15;
    timeDisplay.textContent = timeLeft;

    timerInterval = setInterval(function() {

        timeLeft--;

        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            checkAnswer(true);
        }

    }, 1000);
}


// 6. DISPLAY QUESTION FUNCTION
function displayQuestion() {

    const currentQuestion =
        shuffledQuestions[currentQuestionIndex];

    selectedAnswer = null;
    answerSubmitted = false;

    feedback.textContent = "";
    feedback.className = "";

    submitButton.disabled = true;
    submitButton.hidden = false;
    nextButton.hidden = true;

    questionCount.textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + shuffledQuestions.length;

    questionText.textContent = currentQuestion.question;

    progressBar.style.width =
        (currentQuestionIndex / shuffledQuestions.length * 100) + "%";

    answerOptions.innerHTML = "";

    // Display answer options
    currentQuestion.options.forEach(function(option) {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "option";
        button.textContent = option;

        button.addEventListener("click", function() {

            if (answerSubmitted) return;

            selectedAnswer = option;

            document.querySelectorAll(".option").forEach(function(item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            submitButton.disabled = false;
        });

        answerOptions.appendChild(button);
    });

    startTimer();
}


// 7. CHECK ANSWER FUNCTION
function checkAnswer(timeExpired = false) {

    if (answerSubmitted) return;

    answerSubmitted = true;

    clearInterval(timerInterval);

    const currentQuestion =
        shuffledQuestions[currentQuestionIndex];

    const isCorrect =
        selectedAnswer === currentQuestion.answer;

    if (isCorrect) {

        score++;

        feedback.textContent = "Correct! Well done.";
        feedback.className = "correct-text";

    } else if (timeExpired) {

        feedback.textContent =
            "Time is up! Correct answer: " +
            currentQuestion.answer;

        feedback.className = "incorrect-text";

    } else {

        feedback.textContent =
            "Incorrect! Correct answer: " +
            currentQuestion.answer;

        feedback.className = "incorrect-text";
    }

    // Show correct and incorrect answers
    document.querySelectorAll(".option").forEach(function(button) {

        button.disabled = true;

        if (button.textContent === currentQuestion.answer) {

            button.classList.add("correct");

        } else if (button.textContent === selectedAnswer) {

            button.classList.add("incorrect");
        }
    });

    submitButton.hidden = true;
    nextButton.hidden = false;

    if (currentQuestionIndex === shuffledQuestions.length - 1) {

        nextButton.textContent = "See Results";

    } else {

        nextButton.textContent = "Next Question";
    }
}


// 8. NEXT QUESTION FUNCTION
function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {

        displayQuestion();

    } else {

        showResults();
    }
}


// 9. START QUIZ FUNCTION
function startQuiz() {

    clearInterval(timerInterval);

    score = 0;
    currentQuestionIndex = 0;

    shuffleQuestions();

    welcomeScreen.hidden = true;
    resultScreen.hidden = true;
    quizScreen.hidden = false;

    displayQuestion();
}


// 10. SHOW FINAL RESULTS FUNCTION
function showResults() {

    clearInterval(timerInterval);

    quizScreen.hidden = true;
    resultScreen.hidden = false;

    finalScore.textContent =
        score + " / " + shuffledQuestions.length;

    progressBar.style.width = "100%";

    footerScore.textContent =
        "Quiz finished! Your score: " +
        score + " out of " + shuffledQuestions.length;

    if (score === shuffledQuestions.length) {

        resultMessage.textContent =
            "Excellent! You got all questions correct!";

    } else if (score >= 5) {

        resultMessage.textContent =
            "Good job! Keep practising your knowledge.";

    } else {

        resultMessage.textContent =
            "Keep learning and try again!";
    }
}


// 11. BUTTON EVENT LISTENERS
startButton.addEventListener("click", startQuiz);

submitButton.addEventListener("click", function() {
    checkAnswer(false);
});

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", function() {

    footerScore.textContent =
        "Your score will appear here after completing the quiz.";

    startQuiz();
});
