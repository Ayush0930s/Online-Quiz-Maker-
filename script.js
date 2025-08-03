const quiz = [
  {
    question: "How many times per week do you exercise?",
    options: [
      "3 times or more per week",
      "1 or 2 times per week",
      "Less than 4 times per month",
      "I don't practice sport during the month"
    ],
    answer: 0
  },
  {
    question: "What is the capital of France?",
    options: ["London", "Paris", "Berlin", "Madrid"],
    answer: 1
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Jupiter", "Mars", "Venus"],
    answer: 2
  },
  {
    question: "What is 5 + 7?",
    options: ["10", "11", "12", "13"],
    answer: 2
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: 2
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: 3
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Mark Twain", "Charles Dickens", "William Shakespeare", "Jane Austen"],
    answer: 2
  },
  {
    question: "Which language is used to style web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: 1
  },
  {
    question: "What is the boiling point of water?",
    options: ["100°C", "90°C", "80°C", "70°C"],
    answer: 0
  },
  {
    question: "Which country is famous for the Great Wall?",
    options: ["India", "Egypt", "China", "Mexico"],
    answer: 2
  }
];

let current = 0;
let score = 0;

function loadQuestion() {
  const q = quiz[current];
  document.getElementById("question").innerText = q.question;
  document.getElementById("options").innerHTML = q.options.map((opt, i) => `
    <label>
      <input type="radio" name="option" value="${i}" /> ${opt}
    </label>
  `).join('');
}

function submitAnswer() {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert("Please select an answer.");
    return;
  }
  const answer = parseInt(selected.value);
  if (answer === quiz[current].answer) {
    score++;
  }
  current++;
  if (current < quiz.length) {
    loadQuestion();
  } else {
    document.getElementById("question").style.display = 'none';
    document.getElementById("options").style.display = 'none';
    document.querySelector(".btn").style.display = 'none';
    document.getElementById("result").innerText = `You scored ${score} out of ${quiz.length}`;
  }
}

loadQuestion();