const questions = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: 3
    },
    {
        question: "CSS stands for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: 1
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<hyper>", "<a>", "<link>", "<href>"],
        answer: 1
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["Number", "Boolean", "Float", "Undefined"],
        answer: 2
    },
    {
        question: "Which property is used to change text color in CSS?",
        options: ["font-color", "text-color", "color", "font-style"],
        answer: 2
    },
    {
        question: "Which method converts JSON string to a JavaScript object?",
        options: ["JSON.parse()", "JSON.stringify()", "Object.parse()", "toJSON()"],
        answer: 0
    },
    {
        question: "Which attribute is used in HTML to open a link in a new tab?",
        options: ['target="_self"', 'target="_blank"', 'open="_tab"', 'tab="new"'],
        answer: 1
    },
    {
        question: "Which array method returns a new array with elements that pass a test?",
        options: ["map()", "forEach()", "filter()", "reduce()"],
        answer: 2
    },
    {
        question: "What will be the output of: console.log(typeof NaN);",
        options: ["'number'", "'NaN'", "'undefined'", "'object'"],
        answer: 0
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["var", "let", "const", "define"],
        answer: 2
    }
];

let currentQuestion = 0;
let selectedOption = null;
let score = 0;

function loadQuestion() {
    const q = questions[currentQuestion];
    if (!q) return;

    document.getElementById("question-text").classList.remove("fade");
    void document.getElementById("question-text").offsetWidth; // Trigger reflow
    document.getElementById("question-text").classList.add("fade");

    document.getElementById("question-number").textContent = `Question ${currentQuestion + 1}/${questions.length}`;
    document.getElementById("question-text").textContent = q.question;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {
        const optionDiv = document.createElement("div");
        optionDiv.classList.add("option");
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(optionDiv, index);
        optionsContainer.appendChild(optionDiv);
    });
}

function selectOption(element, index) {
    const allOptions = document.querySelectorAll(".option");
    allOptions.forEach(opt => opt.classList.remove("selected"));
    element.classList.add("selected");
    selectedOption = index;

    document.getElementById("alert-message").style.display = "none";
}

function nextQuestion() {
    if (selectedOption === null) {
        const alertDiv = document.getElementById("alert-message");
        alertDiv.textContent = "Please select an option before continuing.";
        alertDiv.style.display = "block";
        return;
    }

    // ✅ Check answer before moving to next question
    if (questions[currentQuestion] && selectedOption === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;
    selectedOption = null;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
  const quizContainer = document.getElementById("quiz-container");
  quizContainer.innerHTML = `
    <div class="result-animated">
      <h2>🎉 Quiz Completed!</h2>
      <p>You scored <strong>${score}</strong> out of <strong>${questions.length}</strong></p>
      <button onclick="restartQuiz()">Try Again</button>
    </div>
  `;
}


function restartQuiz() {
    currentQuestion = 0;
    selectedOption = null;
    score = 0;

    const quizContainer = document.getElementById("quiz-container");
    quizContainer.innerHTML = `
    <div id="question-number"></div>
    <div id="question-text" class="question"></div>
    <div id="options-container" class="options"></div>
    <button onclick="nextQuestion()" class="next-btn">Next</button>
  `;

    loadQuestion();
}

loadQuestion();
