// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the the equivalent of 20mm in blue fittings?",
    answers: [
      { text: "1", correct: false },
      { text: "3/4", correct: false },
      { text: "1/2", correct: true },
      { text: "2", correct: false },
    ],
  },
  {
    question: "What is the color of electrical pipes?",
    answers: [
      { text: "Blue", correct: false },
      { text: "Orange", correct: true },
      { text: "Black", correct: false },
      { text: "Silver", correct: false },
    ],
  },
  {
    question: "What is our largest size of electrical pipe?",
    answers: [
      { text: "6", correct: false },
      { text: "4", correct: false },
      { text: "3", correct: false },
      { text: "2", correct: true },
    ],
  },
  {
    question: "What brand do we have for spray paints?",
    answers: [
      { text: "sakura", correct: false },
      { text: "pylox", correct: false },
      { text: "Bosny", correct: true },
      { text: "Botny", correct: false },
    ],
  },
  {
    question: "What is the number for gold in Bosny?",
    answers: [
      { text: "352", correct: false },
      { text: "1300", correct: false },
      { text: "351", correct: true },
      { text: "1139", correct: false },
    ],
  },
  {
    question: "What is the number for  GLOSS WHITE in Bosny?",
    answers: [
      { text: "40", correct: true },
      { text: "268", correct: false },
      { text: "139", correct: false },
      { text: "34", correct: false },
    ],
  },
  {
    question: "What is the number PRIMER GREY in Bosny?",
    answers: [
      { text: "168", correct: false },
      { text: "1130", correct: false },
      { text: "1168", correct: false },
      { text: "68", correct: true },
    ],
  },
  {
    question: "What is the number for PRIMER WHITE in Bosny?",
    answers: [
      { text: "34", correct: false },
      { text: "1005", correct: false },
      { text: "268", correct: true },
      { text: "68", correct: false },
    ],
  },
  {
    question: "What is the number METALLIC BLACK in Bosny?",
    answers: [
      { text: "1300", correct: false },
      { text: "1200", correct: false },
      { text: "1139", correct: true },
      { text: "1039", correct: false },
    ],
  },
  {
    question: "What is the number GRASS GREEN in Bosny?",
    answers: [
      { text: "36", correct: false },
      { text: "37", correct: true },
      { text: "25", correct: false },
      { text: "23", correct: false },
    ],
  },
  {
    question: "What is the number CLEAR in Bosny?",
    answers: [
      { text: "191", correct: false },
      { text: "40", correct: false },
      { text: "190", correct: true },
      { text: "68", correct: false },
    ],
  },
  {
    question: "What is the number FLAT CLEAR in Bosny?",
    answers: [
      { text: "191", correct: true },
      { text: "40", correct: false },
      { text: "190", correct: false },
      { text: "68", correct: false },
    ],
  },
  {
    question: "What is the number 68 in Bosny?",
    answers: [
      { text: "green", correct: false },
      { text: "yellow", correct: false },
      { text: "primer grey", correct: true },
      { text: "red", correct: false },
    ],
  },
  {
    question: "What is the number 41 in Bosny?",
    answers: [
      { text: "green", correct: false },
      { text: "yellow", correct: true },
      { text: "white", correct: false },
      { text: "red", correct: false },
    ],
  },
  {
    question: "What is the number 34 in Bosny?",
    answers: [
      { text: "red", correct: false },
      { text: "primer grey", correct: false },
      { text: "light grey", correct: true },
      { text: "yellow", correct: false },
    ],
  },

];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
