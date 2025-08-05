// ✅ QUIZ FUNCTIONALITY
const quiz = [
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Management", "Device Output Mode"],
    answer: 0
  },
  {
    question: "Which tag is used for JavaScript in HTML?",
    options: ["<js>", "<script>", "<javascript>"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

function displayQuestion() {
  const q = quiz[currentQuestion];
  document.getElementById("questionText").textContent = q.question;

  const optionsList = document.getElementById("options");
  optionsList.innerHTML = "";

  q.options.forEach((opt, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<input type="radio" name="option" value="${index}"> ${opt}`;
    optionsList.appendChild(li);
  });

  document.getElementById("scoreText").textContent = "";
}

function nextQuestion() {
  const selected = document.querySelector('input[name="option"]:checked');
  if (selected && parseInt(selected.value) === quiz[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;
  if (currentQuestion < quiz.length) {
    displayQuestion();
  } else {
    document.getElementById("quiz-container").innerHTML = `
      <h3>Your Score: ${score} / ${quiz.length}</h3>
    `;
  }
}

// Show first question on page load
displayQuestion();

// ✅ API FETCH FUNCTIONALITY
function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("jokeText").textContent = `${data.setup} - ${data.punchline}`;
    })
    .catch(() => {
      document.getElementById("jokeText").textContent = "Failed to fetch joke.";
    });
}
