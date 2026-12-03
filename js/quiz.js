const questions = [
    {
        image: "assets/images/quiz/q1_F.jpg",
        answer: "fake",
        explanation: "Replace this with an explanation of the warning signs in email 1."
    },
    {
        image: "assets/images/quiz/q2_F.jpg",
        answer: "fake",
        explanation: "Replace this with an explanation of why email 2 is genuine."
    },
    {
        image: "assets/images/quiz/q3_F.jpg",
        answer: "fake",
        explanation: "Replace this with an explanation of the warning signs in email 3."
    },
    {
        image: "assets/images/quiz/q4_R.jpg",
        answer: "real",
        explanation: "Add the explanation for email 4."
    },
    {
        image: "assets/images/quiz/q5_R.jpg",
        answer: "real",
        explanation: "Add the explanation for email 5."
    }]
    

let currentQuestion = 0;
let score = 0;

const questionScreen = document.getElementById("question-screen");
const feedbackScreen = document.getElementById("feedback-screen");
const resultsScreen = document.getElementById("results-screen");

const questionNumber = document.getElementById("question-number");
const progressBar = document.getElementById("progress-bar");
const emailImage = document.getElementById("email-image");
const feedbackMessage = document.getElementById("feedback-message");

const realButton = document.getElementById("real-btn");
const fakeButton = document.getElementById("fake-btn");
const nextButton = document.getElementById("next-btn");
const retryButton = document.getElementById("retry-btn");


function displayQuestion() {

    const question = questions[currentQuestion];

    // Display the question number
    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    // Update the progress bar
    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    // Display the email image
    emailImage.src = question.image;

    // Show the question screen
    questionScreen.hidden = false;
    feedbackScreen.hidden = true;
    resultsScreen.hidden = true;
}



function checkAnswer(selectedAnswer) {

    const question = questions[currentQuestion];

    if (selectedAnswer === question.answer) {

        score++;

        moveToNextQuestion();

    } else {

        feedbackMessage.textContent =
            `The correct answer is ${question.answer.toUpperCase()}. ${question.explanation}`;

        questionScreen.hidden = true;
        feedbackScreen.hidden = false;
    }
}


function moveToNextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    } else {

        displayResults();

    }
}


realButton.addEventListener("click", function() {
    checkAnswer("real");
});

fakeButton.addEventListener("click", function() {
    checkAnswer("fake");
});

nextButton.addEventListener("click", function() {
    moveToNextQuestion();
});

retryButton.addEventListener("click", function() {

    currentQuestion = 0;
    score = 0;

    displayQuestion();
});

displayQuestion();


