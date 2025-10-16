const settingsContainer = document.getElementById('settings-container');
const quizContainer = document.getElementById('quiz-container');

// Pengaturan
const operatorSelect = document.getElementById('operator-select');
const multiplicationSettings = document.getElementById('multiplication-settings'); // Elemen baru
const tableSelect = document.getElementById('table-select');
const orderSelect = document.getElementById('order-select');
const startBtn = document.getElementById('start-btn');

// Kuis
const questionContainer = document.getElementById('question-container');
const answerInput = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const resultText = document.getElementById('result-text');
const scoreDisplay = document.getElementById('score');
const backBtn = document.getElementById('back-to-settings-btn');

// === 2. Variabel Global ===
let score = 0;
let questions = []; 
let currentQuestionIndex = 0; 
let currentCorrectAnswer = 0;



// Fungsi ini akan berjalan SETIAP KALI user mengganti operator
operatorSelect.addEventListener('change', function() {
    // Jika operator yang dipilih adalah perkalian ('*')
    if (operatorSelect.value === '*') {
        // Tampilkan pengaturan perkalian dengan menghapus class 'hidden'
        multiplicationSettings.classList.remove('hidden');
    } else {
        // Jika operator lain, sembunyikan lagi pengaturan perkalian
        multiplicationSettings.classList.add('hidden');
    }
});

function generateQuestions() {
    const selectedOperator = operatorSelect.value;
    const isRandomOrder = orderSelect.value === 'random';
    questions = []; // Selalu kosongkan soal lama

    // Membuat 10 soal
    for (let i = 1; i <= 10; i++) {
        let questionText, answer;

        // Logika utama berdasarkan operator yang dipilih
        switch (selectedOperator) {
            case '+':
                const addNum1 = Math.floor(Math.random() * 10) + 1;
                const addNum2 = Math.floor(Math.random() * 10) + 1;
                questionText = `${addNum1} + ${addNum2}`;
                answer = addNum1 + addNum2;
                break;
            case '-':
                let subNum1 = Math.floor(Math.random() * 10) + 1;
                let subNum2 = Math.floor(Math.random() * 10) + 1;
                if (subNum1 < subNum2) [subNum1, subNum2] = [subNum2, subNum1]; // Tukar nilai
                questionText = `${subNum1} - ${subNum2}`;
                answer = subNum1 - subNum2;
                break;
            case '*':
                const multiplicationType = tableSelect.value;
                if (multiplicationType === 'all') {
                    // Perkalian acak biasa
                    const mulNum1 = Math.floor(Math.random() * 10) + 1;
                    const mulNum2 = Math.floor(Math.random() * 10) + 1;
                    questionText = `${mulNum1} x ${mulNum2}`;
                    answer = mulNum1 * mulNum2;
                } else {
                    // Fokus pada tabel perkalian tertentu
                    const tableNumber = parseInt(multiplicationType, 10);
                    questionText = `${tableNumber} x ${i}`;
                    answer = tableNumber * i;
                }
                break;
            case '/':
                const divNum2 = Math.floor(Math.random() * 9) + 2; // Hindari pembagian dengan 1
                const divNum1 = Math.floor(Math.random() * 10) + 1;
                const product = divNum1 * divNum2;
                questionText = `${product} / ${divNum2}`;
                answer = divNum1;
                break;
        }
        questions.push({ text: questionText, answer: answer });
    }

    if (isRandomOrder) {
        questions.sort(() => Math.random() - 0.5);
    }
}

function displayNextQuestion() {
    if (currentQuestionIndex < questions.length) {
        const currentQuestion = questions[currentQuestionIndex];
        questionContainer.textContent = currentQuestion.text;
        currentCorrectAnswer = currentQuestion.answer;
        answerInput.value = ''; 
        resultText.textContent = ''; 
        answerInput.focus();
    } else {
        questionContainer.textContent = 'Latihan Selesai!';
        answerInput.classList.add('hidden');
        submitBtn.classList.add('hidden');
        resultText.textContent = `Skor Akhirmu: ${score} dari ${questions.length}`;
    }
}

function checkAnswer() {
    const userAnswer = parseInt(answerInput.value, 10);
    if (isNaN(userAnswer)) {
        resultText.textContent = 'Masukkan jawaban angka!';
        resultText.style.color = 'orange';
        return;
    }
    if (userAnswer === currentCorrectAnswer) {
        score++;
        scoreDisplay.textContent = score;
        resultText.textContent = 'Benar! 👍';
        resultText.style.color = 'green';
    } else {
        resultText.textContent = `Salah. Jawaban: ${currentCorrectAnswer} 👎`;
        resultText.style.color = 'red';
    }
    currentQuestionIndex++;
    setTimeout(displayNextQuestion, 1200);
}

function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    scoreDisplay.textContent = score;
    settingsContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    answerInput.classList.remove('hidden');
    submitBtn.classList.remove('hidden');
    generateQuestions();
    displayNextQuestion();
}

function showSettings() {
    quizContainer.classList.add('hidden');
    settingsContainer.classList.remove('hidden');
}


// === 5. Event Listeners ===
startBtn.addEventListener('click', startQuiz);
submitBtn.addEventListener('click', checkAnswer);
backBtn.addEventListener('click', showSettings);
answerInput.addEventListener('keyup', function(event) {
    if (event.key === 'Enter') checkAnswer();
});