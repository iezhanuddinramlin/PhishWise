const questions = [
    {
        image: "assets/images/quiz/q1_F.jpg",
        answer: "fake",
        explanation: "Details are bare and the phone number on  the bottom is not a business number but a personal phone number. Most companies would have a dedicated landline number starting with 0191. Also doesnt call the user by name just says hi. Vagueness"
    },
    {
        image: "assets/images/quiz/q2_F.jpg",
        answer: "fake",
        explanation: "It is a fake email beacuse of the wrongly spelled email domain. This one can be a hard one especially if you dont know the right spelling for the given domain"
    },
    {
        image: "assets/images/quiz/q3_F.jpg",
        answer: "fake",
        explanation: "It is fake because of the urgency within the email to try and get the user to share their payment details"
    },
    {
        image: "assets/images/quiz/q4_R.jpg",
        answer: "real",
        explanation: "The email is real because the email domain is spelled correctly"
    },
    {
        image: "assets/images/quiz/q5_R.jpg",
        answer: "real",
        explanation: "Argos is real as its got verified email domain, does not ask for the user to do anything and is literally a receipt."
    },
    {
        image: "assets/images/quiz/q6_F.jpg",
        answer: "fake",
        explanation: "It is fake because of the urgency within the email to try and get the user to claim the given offer, wich would probably involve the user to share their personal details"
    },
    {
        image: "assets/images/quiz/q7_F.jpg",
        answer: "fake",
        explanation: "The email domain is fake, and the button is fake as you do not need to sign in to redeem a bake. The user would know its automatically added to their app."
    },
    {
        image: "assets/images/quiz/q8_F.jpg",
        answer: "fake",
        explanation: "This is fake as it's got signs of urgency, asks for important documents that your employer would not ask you out of the blue. "
    },
    {
        image: "assets/images/quiz/q9_R.png",
        answer: "real",
        explanation: "The sender is displayed as Apple with an Apple domain email address, and the email includes consistent branding, product information and an unsubscribe option. These are clues that support it being a genuine marketing email."
    }
]
    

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

function displayResults() {

    questionScreen.hidden = true;
    feedbackScreen.hidden = true;
    resultsScreen.hidden = false; 

    document.getElementById("final-score").textContent = `${score} out of ${questions.length}.`;
    let quizGrade = "";

    if (score == questions.length) {
        quizGrade = "Master";
    } else if (score >= questions.length * (2/3)) {
        quizGrade = "Intermediate";
    } else {
        quizGrade = "Beginner";
    }

    document.getElementById("final-level").textContent = `Grade: ${quizGrade}`;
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


