const quizData = [
  { question: "What is the apital of Nigeria?",
     options: ["Lagos","Anambra","Abuja","Enugu"], 
     correct: "Abuja" },
  { question: "HTML stands for?",
     options: ["Hyper Trainer Marking Language","Hyper Text Markup Language","Hyper Text Marketing Language","Hyper Text Markup Leveler"], 
     correct: "Hyper Text Markup Language" },
  { question: "CSS is used for?",
     options: ["Structuring","Styling","Inputing logic","Collecting data"],
      correct: "Styling" },
  { question: "JavaScript is a?", 
    options: ["Programming Language","Styling Tool","Database","Browser"], 
    correct: "Programming Language" },
  { question: "Nigeria gained her independence in?", 
    options: ["1971","1950","1960","1963"],
     correct: "1960" },
  { question: "Which tag is used for linking JavaScript to HTML?",
     options: ["<Java/Src>","<js>","<javascript>","<script>"],
      correct: "<script>" },
  { question: "Which company created JS?", 
    options: ["Microsoft","Google","Netscape","Apple"], 
    correct: "Netscape" },
  { question: "Comment symbol in JS?", 
    options: ["//","#","<!-- -->","**"], 
     correct: "//" },
  { question: "Which of the following methods is used to convert JSON string into an object?",
     options: ["JSON.convert()","JSON.stringify()","JSON.parse()","JSON.object()"], 
     correct: "JSON.parse()" },
  { question: "What tag is usually used for header?",
     options: ["<h6>","<h1>","<head>","<p>"],
      correct: "<h1>" }
];

let currentQuestion = 0;
let userAnswers = new Array(quizData.length).fill(null);
let timeLeft = 60;
let timer;

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    const timerEl = document.getElementById("timer");
    timerEl.innerText = `Time left: ${timeLeft}s`;

    if (timeLeft <= 10) timerEl.classList.add("low-time");

    if (timeLeft <= 0) {
      clearInterval(timer);
      showResults(true);
    }
  }, 1000);
}

function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById("question").innerText = q.question;

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;

    if (userAnswers[currentQuestion] === option) {
      btn.style.background = "#106931";
    }

    btn.onclick = () => {
      userAnswers[currentQuestion] = option;
      loadQuestion(); // reload to show selection
    };

    optionsContainer.appendChild(btn);
  });

  document.getElementById("progress").innerText =
    `Question ${currentQuestion + 1} of ${quizData.length}`;

  document.getElementById("prevBtn").disabled = currentQuestion === 0;
  document.getElementById("nextBtn").innerText =
    currentQuestion === quizData.length - 1 ? "Finish" : "Next";
}


document.getElementById("prevBtn").onclick = () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
};

document.getElementById("nextBtn").onclick = () => {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    clearInterval(timer);
    showResults(false);
  }
};

function showResults(timeUp) {
  let score = 0;

  quizData.forEach((q, index) => {
    if (userAnswers[index] === q.correct) {
      score++;
    }
  });

  document.querySelector(".quiz-container").innerHTML = `
    <h2>${timeUp ? "Time's up!" : "Quiz Completed!"}</h2>
    <p>Your Score: ${score} / ${quizData.length}</p>
    <button class="restart-btn" onclick="location.reload()">Restart</button>
  `;
}

loadQuestion();
startTimer();