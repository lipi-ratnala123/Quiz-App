const questions = [
    {
        question: "Which language is used to structure web pages?",
        answers: [
            { text: "Python", correct: false },
            { text: "HTML", correct: true },
            { text: "Java", correct: false },
            { text: "C++", correct: false }
        ]
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            { text: "CSS", correct: true },
            { text: "Python", correct: false },
            { text: "C", correct: false },
            { text: "Java", correct: false }
        ]
    },
    {
        question: "Which language adds interactivity to websites?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: false },
            { text: "JavaScript", correct: true },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            { text: "<img>", correct: false },
            { text: "<p>", correct: false },
            { text: "<a>", correct: true },
            { text: "<h1>", correct: false }
        ]
    },
    {
        question: "Which method selects an element using its ID?",
        answers: [
            { text: "getElementById()", correct: true },
            { text: "getElementsByClass()", correct: false },
            { text: "queryAll()", correct: false },
            { text: "getElement()", correct: false }
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const questionNumber = document.getElementById("question-number");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress-bar");
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
function showQuestion() {
  nextButton.disabled = true;
  feedback.textContent = "";
  let currentQuestion = questions[currentQuestionIndex];
   questionNumber.textContent =`Question ${currentQuestionIndex + 1} of ${questions.length}`;
   let progress = ((currentQuestionIndex + 1) / questions.length) * 100;
   progressBar.style.width = progress + "%";
   questionElement.textContent = currentQuestion.question;
   answerButtons.innerHTML = "";
   currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.addEventListener("click", () => {
      selectAnswer(button, answer.correct);
    });
    answerButtons.appendChild(button);
  });
  startTimer();
}
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    document.getElementById("timer").style.color = "#e65c00";
    document.getElementById("timer").textContent =
        `Time: ${timeLeft}s`;
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent =
            `Time: ${timeLeft}s`;
            if (timeLeft <= 5) {
              document.getElementById("timer").style.color = "red";
            } else {
              document.getElementById("timer").style.color = "#e65c00";
            }
            if (timeLeft <= 0) {
              clearInterval(timerInterval);
              feedback.textContent = "Time's Up!";
              handleNextButton();
            }
          }, 1000);
  }
function selectAnswer(selectedButton, isCorrect) {
  clearInterval(timerInterval);
  const buttons = answerButtons.querySelectorAll("button");
  buttons.forEach(button => {
    button.disabled = true;
  });
  if (isCorrect) {
    score++;
    selectedButton.classList.add("correct");
    feedback.textContent = "Correct Answer!";
  } else {
    selectedButton.classList.add("wrong");
    feedback.textContent = "Wrong Answer!";
  }
  const currentQuestion = questions[currentQuestionIndex];
  buttons.forEach((button, index) => {
    if (currentQuestion.answers[index].correct) {
      button.classList.add("correct");
     }
    });
    nextButton.disabled = false;
}
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}
function showResult() {
    document.querySelector(".quiz-header").style.display = "none";
    questionElement.style.display = "none";
    answerButtons.style.display = "none";
    feedback.style.display = "none";
    nextButton.style.display = "none";
    resultContainer.style.display = "block";
    finalScore.textContent =
        `Your Score: ${score}/${questions.length}`;
    if (score === questions.length) {
        resultMessage.textContent = "Excellent! Perfect Score!";
    } else if (score >= 3) {
        resultMessage.textContent = "Great Job! Keep Practicing!";
    } else {
        resultMessage.textContent = "Good Try! Practice More!";
    }
}
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.style.display = "none";
    document.querySelector(".quiz-header").style.display = "flex";
    questionElement.style.display = "block";
    answerButtons.style.display = "block";
    feedback.style.display = "block";
    nextButton.style.display = "block";
    showQuestion();
}
nextButton.addEventListener("click", handleNextButton);
restartButton.addEventListener("click", restartQuiz);
showQuestion();
