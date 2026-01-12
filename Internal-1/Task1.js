var question = document.getElementById("question");
var optA = document.getElementById("optA");
var optB = document.getElementById("optB");
var optC = document.getElementById("optC");

var btnA = document.getElementById("btnA");
var btnB = document.getElementById("btnB");
var btnC = document.getElementById("btnC");

var correctAnswer = "";
var randomQ = Math.floor(Math.random() * 3);

function startQuiz()
{

    btnA.innerHTML = `<button onclick="choose('A')">A</button>`;
    btnB.innerHTML = `<button onclick="choose('B')">B</button>`;
    btnC.innerHTML = `<button onclick="choose('C')">C</button>`;

    if (randomQ == 0) {
        question.innerHTML = "<h3>What is the Capital of India?</h3>";
        optA.innerHTML = "A) Delhi";
        optB.innerHTML = "B) Hyderabad";
        optC.innerHTML = "C) Mumbai";
        correctAnswer = "A";
    }

    if (randomQ == 1) {
        question.innerHTML = "<h3>What is the correct version of HTML?</h3>";
        optA.innerHTML = "A) HTML 3";
        optB.innerHTML = "B) HTML 4";
        optC.innerHTML = "C) HTML 5";
        correctAnswer = "C";
    }


    if (randomQ == 2) {
        question.innerHTML = "<h3>Who is the President of India (2024)?</h3>";
        optA.innerHTML = "A) Narendra Modi";
        optB.innerHTML = "B) Droupadi Murmu";
        optC.innerHTML = "C) Amit Shah";
        correctAnswer = "B";
    }
}

function choose(option) {
    if (option == correctAnswer) {
        alert("Correct!");
    } else {
        alert("Wrong!");
    }
}