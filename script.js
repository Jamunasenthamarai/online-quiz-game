let questions = [
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<anchor>", "<a>", "<hyperlink>"],
        answer: 2
    },
    {
        question: "Which tag is used to insert an image in HTML?",
        options: ["<image>", "<img>", "<picture>", "<src>"],
        answer: 1
    },
    {
        question: "Which CSS property changes text color?",
        options: ["color", "background-color", "text-color", "font-color"],
        answer: 0
    },
    {
        question: "Which symbol is used for ID selector in CSS?",
        options: [".", "[", "{", "#"],
        answer: 3
    },
    {
        question: "Which CSS property makes an element a Flex container?",
        options: ["display: flex", "flex-direction", "justify-content", "align-items"],
        answer: 0
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["/* */", "#", "//", "<!-- -->"],
        answer: 2
    },
    {
        question: "What will console.log(typeof []) output?",
        options: ["array", "object", "undefined", "null"],
        answer: 1
    },
    {
        question: 'What is output? let x="5"; let y=2; console.log(x+y);',
        options: ["7", "52", "5", "2"],
        answer: 1
    },
    {
        question: "Difference between == and === ?",
        options: [
            "No difference",
            "== checks value, === checks value and type",
            "== checks type, === checks value",
            "Both check only value"
        ],
        answer: 1
    },
    {
        question: "Which JavaScript event occurs when a button is clicked?",
        options: ["onload", "onsubmit", "onchange", "onclick"],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("progress").textContent =
        "Question " + (currentQuestion + 1) + " / " + questions.length;

    document.getElementById("question").textContent =
        questions[currentQuestion].question;

    document.getElementById("btn0").textContent =
        questions[currentQuestion].options[0];

    document.getElementById("btn1").textContent =
        questions[currentQuestion].options[1];

    document.getElementById("btn2").textContent =
        questions[currentQuestion].options[2];

    document.getElementById("btn3").textContent =
        questions[currentQuestion].options[3];
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("progress").textContent = "";
    document.getElementById("question").textContent = "Quiz Completed 🎉";

    document.querySelector(".options").style.display = "none";

    document.getElementById("score").textContent =
        "Your Score: " + score + " / " + questions.length;

    document.getElementById("restart").style.display = "inline-block";
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.querySelector(".options").style.display = "block";
    document.getElementById("restart").style.display = "none";
    document.getElementById("score").textContent = "";

    loadQuestion();
}

loadQuestion();