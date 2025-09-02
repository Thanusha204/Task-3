// --- Task 2: Interactive Quiz Logic ---
const questions = [
    {
        question: "Which city is known as the 'City of Palaces'?",
        answers: [
            { text: "Bengaluru", correct: false },
            { text: "Mysore", correct: true },
            { text: "Mangalore", correct: false },
            { text: "Hubli", correct: false }
        ]
    },
    {
        question: "Hampi, a UNESCO World Heritage Site, was the capital of which empire?",
        answers: [
            { text: "Chola Empire", correct: false },
            { text: "Chalukya Dynasty", correct: false },
            { text: "Vijayanagara Empire", correct: true },
            { text: "Maurya Empire", correct: false }
        ]
    },
    {
        question: "The 'Scotland of India' is a nickname for which hill station?",
        answers: [
            { text: "Nandi Hills", correct: false },
            { text: "Chikmagalur", correct: false },
            { text: "Coorg", correct: true },
            { text: "Sakleshpur", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question-text");
const answerButtonsElement = document.getElementById("answer-buttons");
const resultContainer = document.getElementById("result-container");
const finalScoreElement = document.getElementById("final-score");
const restartButton = document.getElementById("restart-quiz-btn");
const questionContainer = document.getElementById("question-container");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainer.style.display = 'block';
    resultContainer.style.display = 'none';
    showQuestion();
}
function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn");
        if (answer.correct) {
            button.dataset.correct = "true";
        }
        button.addEventListener("click", selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}
function resetState() {
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}
function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    if (isCorrect) {
        score++;
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("wrong");
    }
    Array.from(answerButtonsElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}
function showResults() {
    questionContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    finalScoreElement.innerText = `You scored ${score} out of ${questions.length}!`;
}
restartButton.addEventListener("click", startQuiz);
startQuiz();

// --- Task 3: API Integration Logic ---
const placeNameElement = document.getElementById("place-name");
const placeDescriptionElement = document.getElementById("place-description");
const placeImageElement = document.getElementById("place-image");
const fetchBtn = document.getElementById("fetch-btn");

const placesData = [
    {
        name: "Mysore Palace",
        description: "An opulent royal residence in Mysore, known for its Indo-Saracenic architecture and vibrant light-and-sound show in the evenings.",
        image: "https://example.com/images/mysore_palace.jpg" 
    },
    {
        name: "Hampi Monuments",
        description: "A UNESCO World Heritage Site, Hampi is famous for the ruins of the Vijayanagara Empire, including the iconic Virupaksha Temple and Vittala Temple.",
        image: "https://example.com/images/hampi_monuments.jpg"
    },
    {
        name: "Jog Falls",
        description: "The second-highest plunge waterfall in India, located in the lush Western Ghats. It's a spectacular sight, especially during the monsoon season.",
        image: "https://example.com/images/jog_falls.jpg"
    },
    {
        name: "Gommateshwara Statue",
        description: "A 57-foot tall monolithic statue of Bahubali in Shravanabelagola, one of the most important pilgrimage sites for Jains.",
        image: "https://example.com/images/gommateshwara.jpg"
    }
];

let apiIndex = 0;
function showNextPlace() {
    if (apiIndex >= placesData.length) {
        apiIndex = 0;
    }
    const place = placesData[apiIndex];
    placeNameElement.textContent = place.name;
    placeDescriptionElement.textContent = place.description;

    apiIndex++;


fetchBtn.addEventListener("click", showNextPlace);
showNextPlace();