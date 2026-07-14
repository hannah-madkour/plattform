let questions = [
  { question: "What is the capital of Canada?", answer: "ottawa" },
  { question: "Which planet is known as the Red Planet? ", answer: "mars" },

  { question: "Which ocean is the largest?", answer: "pacific" },
  { question: "Who painted the Mona Lisa?", answer: "leonardo da vinci" },
];
let timeLeft = 10;
let timer;
let timerInterval;

let currentQuestion;
function startQuestion() {
  const randomIndex = Math.floor(Math.random() * questions.length);
  currentQuestion = questions[randomIndex];
  document.getElementById("result").innerHTML = currentQuestion.question;
  document.getElementById("answer").value = "";
  startTimer();
}
function checkAnswer() {
  let userAnswer = document.getElementById("answer").value;
  if (userAnswer.toLowerCase() == currentQuestion.answer.toLowerCase()) {
    document.getElementById("resultAnswer").textContent = " Correct!";
  } else {
    document.getElementById("resultAnswer").textContent = "False";
  }
}
function nextQuestion() {
  startQuestion();
  document.getElementById("resultAnswer").textContent = "";
  document.getElementById("answer").value = "";
}
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 10;
  document.getElementById("timer").textContent = timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      document.getElementById("timerMessage").textContent = "Time Over!";
    }
  }, 1000);
}
function resetTimer() {}
