// VARIABEL GLOBAL BARU: MENJADI 20 SOAL PER KUIS
let studentName = "";
let totalScore = 0;
const MAX_SCORE_Q1 = 20; // TOTAL 20 ITEM Kuis 1
const MAX_SCORE_Q2 = 20; // TOTAL 20 ITEM Kuis 2
const MAX_SCORE = MAX_SCORE_Q1 + MAX_SCORE_Q2; // TOTAL MAKSIMUM 40

// Data Kuis 1: ID Ikon (Kiri) -> ID Nama Layanan (Kanan)
const QUIZ_DATA_1 = {
    // 20 Pasangan Ikon ke Nama Layanan
    'icon-gopay': 'name-gopay',
    'icon-brimo': 'name-brimo',
    'icon-bjb': 'name-bjb',
    'icon-bukalapak': 'name-bukalapak',
    'icon-bcamobile': 'name-bcamobile',
    'icon-blibli': 'name-blibli',
    'icon-lazada': 'name-lazada',
    'icon-alibaba': 'name-alibaba',
    'icon-dana': 'name-dana',
    'icon-amazon': 'name-amazon',
    'icon-shoopeepay': 'name-shoopeepay',
    'icon-ovo': 'name-ovo',
    'icon-tiktokshop': 'name-tiktokshop',
    'icon-traveloka': 'name-traveloka',
    'icon-qris': 'name-qris',
    'icon-tokopedia': 'name-tokopedia',
    'icon-mastercard': 'name-mastercard',
    'icon-linkaja': 'name-linkaja',
    'icon-olx': 'name-olx',
    'icon-shoopee': 'name-shoopee'
};

// Data Kuis 2: ID Nama Layanan (Kiri) -> ID Deskripsi/Penjelasan (Kanan) - TELAH DIPERBARUI
const QUIZ_DATA_2 = {
    // 20 Pasangan Nama Layanan ke Deskripsi
    'name-alibaba': 'desc-alibaba',
    'name-amazon': 'desc-amazon',
    'name-bcamobile': 'desc-bcamobile',
    'name-bjb': 'desc-bjb',
    'name-blibli': 'desc-blibli',
    'name-brimo': 'desc-brimo',
    'name-bukalapak': 'desc-bukalapak',
    'name-dana': 'desc-dana',
    'name-gopay': 'desc-gopay',
    'name-lazada': 'desc-lazada',
    'name-linkaja': 'desc-linkaja',
    'name-mastercard': 'desc-mastercard',
    'name-olx': 'desc-olx',
    'name-ovo': 'desc-ovo',
    'name-qris': 'desc-qris',
    'name-shoopee': 'desc-shoopee',
    'name-shoopeepay': 'desc-shoopeepay',
    'name-tiktokshop': 'desc-tiktokshop',
    'name-tokopedia': 'desc-tokopedia',
    'name-traveloka': 'desc-traveloka'
};

// State Kuis
let currentSelections = { 'left': null, 'right': null };
let matchedPairs1 = new Set();
let matchedPairs2 = new Set();


// ==================================
// FUNGSI NAVIGASI
// ==================================
function showPage(id) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
    const confettiLayer = document.getElementById('confetti-layer');
    if (confettiLayer) confettiLayer.classList.add('hidden');
}


// ==================================
// LOGIKA HALAMAN AWAL
// ==================================
const nameInput = document.getElementById('student-name');
const startBtn = document.getElementById('start-quiz-btn');

nameInput.addEventListener('input', () => {
    startBtn.disabled = nameInput.value.trim() === "";
});

startBtn.addEventListener('click', () => {
    studentName = nameInput.value.trim();
    if (studentName) {
        showPage('quiz1-page');
        initMatchingQuiz(1);
    }
});


// ==================================
// LOGIKA QUIZ CLICK-TO-MATCH
// ==================================
function initMatchingQuiz(quizNumber) {
    currentSelections = { 'left': null, 'right': null };
    const matchingContainer = document.getElementById('matching' + quizNumber);
    const checkBtn = document.getElementById('check-quiz' + quizNumber + '-btn');

    matchingContainer.querySelectorAll('.match-item').forEach(item => {
        item.classList.remove('selected', 'correct', 'locked', 'wrong');
        item.removeEventListener('click', handleMatchClick);
        item.addEventListener('click', handleMatchClick);
    });

    document.getElementById('next-quiz2-btn').classList.add('hidden');
    document.getElementById('show-results-btn').classList.add('hidden');
    checkBtn.disabled = true;
}


function handleMatchClick(event) {
    const item = event.currentTarget;
    const pageId = item.closest('.page').id;
    
    if (item.classList.contains('locked')) return; 

    // Tentukan kolom 'left' berdasarkan kuis saat ini
    let isLeftColumn = false;
    // Kuis 1: Kolom Ikon/Logo adalah 'left'
    if (pageId === 'quiz1-page') {
        isLeftColumn = item.closest('.icons-column') !== null;
    } 
    // Kuis 2: Kolom Nama Layanan adalah 'left'
    else if (pageId === 'quiz2-page') {
        isLeftColumn = item.closest('.names-column') !== null;
    }

    const type = isLeftColumn ? 'left' : 'right';

    // Bersihkan seleksi sebelumnya di kolom yang sama
    if (currentSelections[type]) {
        currentSelections[type].classList.remove('selected');
    }

    // Tetapkan seleksi baru
    item.classList.add('selected');
    currentSelections[type] = item;

    // Cek kecocokan jika kedua sisi sudah dipilih
    if (currentSelections.left && currentSelections.right) {
        checkMatch(pageId);
    }
}

function checkMatch(pageId) {
    const leftItem = currentSelections.left;
    const rightItem = currentSelections.right;
    const quizNumber = pageId === 'quiz1-page' ? 1 : 2;
    const quizData = quizNumber === 1 ? QUIZ_DATA_1 : QUIZ_DATA_2;
    const matchedSet = quizNumber === 1 ? matchedPairs1 : matchedPairs2;

    const leftId = leftItem.id;
    const rightId = rightItem.id;

    // Cek kecocokan
    if (quizData[leftId] === rightId) {
        // Cocok Benar
        leftItem.classList.remove('selected');
        rightItem.classList.remove('selected');

        leftItem.classList.add('correct', 'locked');
        rightItem.classList.add('correct', 'locked');

        matchedSet.add(leftId);

        // AKTIFKAN TOMBOL 'CEK JAWABAN' JIKA SEMUA BENAR (20 pasangan)
        const maxScore = quizNumber === 1 ? MAX_SCORE_Q1 : MAX_SCORE_Q2;
        if (matchedSet.size === maxScore) {
            document.getElementById('check-quiz' + quizNumber + '-btn').disabled = false;
        }

    } else {
        // Cocok Salah - Beri feedback singkat lalu reset seleksi
        leftItem.classList.add('wrong');
        rightItem.classList.add('wrong');

        setTimeout(() => {
            leftItem.classList.remove('selected', 'wrong');
            rightItem.classList.remove('selected', 'wrong');
        }, 500);
    }

    // Reset seleksi
    currentSelections = { 'left': null, 'right': null };
}


// Tombol Cek Jawaban (Menghitung Skor dan Lanjut)
document.getElementById('check-quiz1-btn').addEventListener('click', () => {
    totalScore += matchedPairs1.size;
    document.getElementById('next-quiz2-btn').classList.remove('hidden');
    document.getElementById('check-quiz1-btn').disabled = true;
});

document.getElementById('next-quiz2-btn').addEventListener('click', () => {
    showPage('quiz2-page');
    initMatchingQuiz(2);
});

document.getElementById('check-quiz2-btn').addEventListener('click', () => {
    totalScore += matchedPairs2.size;
    document.getElementById('show-results-btn').classList.remove('hidden');
    document.getElementById('check-quiz2-btn').disabled = true;
});


// ==================================
// LOGIKA HASIL & SERTIFIKAT
// ==================================

document.getElementById('show-results-btn').addEventListener('click', () => {
    showPage('result-page');
    displayResults();
});

function displayResults() {
    const percentage = (totalScore / MAX_SCORE) * 100;
    const scoreElement = document.getElementById('final-score');
    const nameElement = document.getElementById('result-name');
    const messageElement = document.getElementById('result-message');
    const retryBtn = document.getElementById('retry-btn');
    
    nameElement.textContent = studentName;
    scoreElement.textContent = `${totalScore} / ${MAX_SCORE} (${percentage.toFixed(0)}%)`;

    if (percentage >= 90) {
        messageElement.textContent = "Sangat Baik! Anda memiliki pemahaman yang luar biasa tentang layanan digital dan logo-nya.";
        messageElement.style.backgroundColor = 'var(--success-color)';
        startConfettiAnimation(); 
        retryBtn.classList.add('hidden');
    } else if (percentage >= 70) {
        messageElement.textContent = "Baik. Pemahaman Anda sudah bagus. Terus tingkatkan!";
        messageElement.style.backgroundColor = 'gold';
        startConfettiAnimation();
        retryBtn.classList.add('hidden');
    } else {
        messageElement.textContent = "Perlu Belajar Lebih Lanjut. Nilai Anda di bawah 70%. Silakan ulangi game.";
        messageElement.style.backgroundColor = 'var(--error-color)';
        retryBtn.classList.remove('hidden'); 
    }
}

// Ulangi Game
document.getElementById('retry-btn').addEventListener('click', () => {
    totalScore = 0;
    matchedPairs1.clear();
    matchedPairs2.clear();
    document.getElementById('student-name').value = "";
    document.getElementById('start-quiz-btn').disabled = true;
    
    document.querySelectorAll('.match-item').forEach(item => {
        item.classList.remove('selected', 'correct', 'locked', 'wrong');
    });
    
    showPage('home-page');
});


// ==================================
// LOGIKA ANIMASI CONFETTI (DASAR)
// ==================================

function startConfettiAnimation() {
    const confettiContainer = document.getElementById('confetti-layer');
    if (!confettiContainer) return;
    
    // Clear previous confetti
    while (confettiContainer.firstChild) {
        confettiContainer.removeChild(conffettiContainer.firstChild);
    }
    confettiContainer.classList.remove('hidden');

    const colors = ['#FFC0CB', '#ADFF2F', '#00BFFF', '#FFD700', '#FFFFFF']; 

    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.classList.add('confetti-piece');
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = `${Math.random() * 2}s`;
        piece.style.animationDuration = `${2 + Math.random() * 3}s`;
        confettiContainer.appendChild(piece);
    }

    setTimeout(() => {
        confettiContainer.classList.add('hidden');
        // Clear confetti pieces
        while (confettiContainer.firstChild) {
            confettiContainer.removeChild(confettiContainer.firstChild);
        }
    }, 5000); 
}


// ==================================
// INISIALISASI
// ==================================

document.addEventListener('DOMContentLoaded', () => {
    showPage('home-page');
});