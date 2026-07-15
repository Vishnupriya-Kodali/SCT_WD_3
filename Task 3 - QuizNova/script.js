// ===================================
// QUESTIONS
// ===================================

const quizData = [

    {
        question: "Which HTML tag is used to create a hyperlink?",

        options: ["<link>", "<a>", "<href>", "<url>"],

        answer: 1
    },

    {
        question: "Which CSS property changes the text color?",

        options: ["font-color", "text-color", "color", "background"],

        answer: 2
    },

    {
        question: "Which company developed JavaScript?",

        options: ["Microsoft", "Google", "Netscape", "Oracle"],

        answer: 2
    },

    {
        question: "Which symbol is used for IDs in CSS?",

        options: [".", "#", "*", "&"],

        answer: 1
    },

    {
        question: "Which method selects an element by its ID?",

        options: [

            "querySelectorAll()",

            "getElementById()",

            "getElementsByClassName()",

            "queryAll()"
        ],

        answer: 1
    }

];
// ===================================
// VARIABLES
// ===================================

let currentQuestion = 0;

let score = 0;

let selectedAnswer = null;

let userAnswers = [];

let answered = false;

let timeLeft = 30;

let timerInterval;

let answeredQuestions = [];

let scoredQuestions = [];

function startTimer(){

    clearInterval(timerInterval);

    timeLeft = 30;

    timer.textContent = `⏱️ Time: ${timeLeft}s`;

    if(timeLeft <= 5){

    timer.classList.add("warning");

    

}


    timerInterval = setInterval(()=>{

    timeLeft--;

    timer.textContent = `⏱️ Time: ${timeLeft}s`;


    if(timeLeft <= 5){

        timer.classList.add("warning");

    }


    if(timeLeft <= 0){

        clearInterval(timerInterval);

        timer.textContent = "⏰ Time's Up!";

        timer.classList.add("warning");

        answeredQuestions[currentQuestion] = true;

        answered = true;


        // Disable options after time ends
        document.querySelectorAll(".option-btn").forEach(btn => {

            btn.disabled = true;

        });


        setTimeout(()=>{

            timer.classList.remove("warning");

            selectedAnswer = -1; // no answer selected

            nextBtn.click();

        },1000);

    }


},1000);
}
// ===================================
// ELEMENTS
// ===================================

const welcomeScreen = document.getElementById("welcomeScreen");

const quizScreen = document.getElementById("quizScreen");

const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");

const question = document.getElementById("question");

const options = document.getElementById("options");

const questionNumber = document.getElementById("questionCounter");

const progress = document.getElementById("progressBar");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const scoreText = document.getElementById("score");

const message = document.getElementById("message");

const restartBtn = document.getElementById("restartBtn");

const timer = document.getElementById("timer");
// ===================================
// START QUIZ
// ===================================

startBtn.addEventListener("click", () => {

    welcomeScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    loadQuestion();

});
// ===================================
// LOAD QUESTION
// ===================================

function loadQuestion(){

    if(!answeredQuestions[currentQuestion]){

        startTimer();

    }

    answered = answeredQuestions[currentQuestion] || false;

    const current = quizData[currentQuestion];

    selectedAnswer = userAnswers[currentQuestion] ?? null;

    question.textContent = current.question;

    questionNumber.textContent =
    `Question ${currentQuestion + 1} of ${quizData.length}`;

    progress.style.width =
`${(currentQuestion / quizData.length) * 100}%`;

    options.innerHTML = "";

    current.options.forEach((option, index)=>{

        const button = document.createElement("button");

        button.textContent = option;

        button.className = "option-btn";

        if(selectedAnswer === index){

    button.classList.add("selected");

}

        if(answeredQuestions[currentQuestion]){

    button.disabled = true;

}

        button.addEventListener("click", () => {

            if(answered) return;

            clearInterval(timerInterval);

    selectedAnswer = index;

    document.querySelectorAll(".option-btn").forEach(btn => {

        btn.classList.remove("selected");
        btn.classList.remove("correct");
        btn.classList.remove("wrong");

    });


    if (index === current.answer) {

        button.classList.add("correct");

    } 
    else {

        button.classList.add("wrong");

        

        

        document.querySelectorAll(".option-btn")[current.answer]
        .classList.add("correct");

        

    }
    answered = true;

    answeredQuestions[currentQuestion] = true;

});
        options.appendChild(button);

    });

}
// ===========================
// NEXT BUTTON
// ===========================

nextBtn.addEventListener("click", () => {

    if (selectedAnswer === null && !answeredQuestions[currentQuestion]) {

        alert("Please select an answer!");

        return;

    }

    if(selectedAnswer !== -1){

    userAnswers[currentQuestion] = selectedAnswer;

}

    if (
    selectedAnswer === quizData[currentQuestion].answer &&
    !scoredQuestions[currentQuestion]
) {

    score++;

    scoredQuestions[currentQuestion] = true;

}
    currentQuestion++;

    selectedAnswer = null;

    if (currentQuestion < quizData.length) {

        loadQuestion();

    } else {

    progress.style.width = "100%";

    setTimeout(() => {

        showResult();

    }, 500);

}

});
prevBtn.addEventListener("click", () => {

    if(currentQuestion > 0){

        currentQuestion--;

        loadQuestion();

    }

});

// ===========================
// SHOW RESULT
// ===========================

function showResult(){

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    scoreText.textContent = `${score} / ${quizData.length}`;


    if (score === quizData.length) {

        message.textContent = "Excellent! 🏆 You mastered this quiz!";

    } 
    else if (score >= quizData.length * 0.6) {

        message.textContent = "Great job! 👏 Keep improving!";

    } 
    else {

        message.textContent = "Keep practicing! 💪 You will get better!";

    }

}
// ===========================
// RESTART QUIZ
// ===========================
restartBtn.addEventListener("click", () => {

    resultScreen.classList.add("hide-animation");


    setTimeout(() => {

        currentQuestion = 0;

        score = 0;

        scoredQuestions = [];

        selectedAnswer = null;

        userAnswers = [];

        answeredQuestions = [];


        resultScreen.classList.add("hidden");

        resultScreen.classList.remove("hide-animation");


        welcomeScreen.classList.remove("hidden");

        welcomeScreen.classList.add("show-animation");


    }, 400);


});
