/**
 * بنك الأسئلة الخاص بقواعد التصغير في اللغة العربية (10 أسئلة شاملة ومصاغة بدقة)
 */
const questionsData = [
    {
        question: "ما هو تصغير كلمة (قَلَم)؟",
        choices: ["قُلَيّم", "قُلَيْم", "أُقَيْلام", "قُوَيْلم"],
        correct: "قُلَيْم",
        explanation: "يصغر الاسم الثلاثي على وزن (فُعَيْل)، فنقول في تصغير قَلَم: قُلَيْم بضم أوله وفتح ثانيه وزيادة ياء التصغير الساكنة."
    },
    {
        question: "ما تصغير كلمة (كِتَاب)؟",
        choices: ["كُتَيّب", "كُتَيْب", "كُتَيّب بضم الكاف", "كُتَيْب الممدود"],
        correct: "كُتَيّب",
        explanation: "كلمة كِتَاب اسم رباعي وثالثه حرف مد (الألف)، يقلب حرف المد ياءً ثم يدمج في ياء التصغير ليصبح مشدداً على وزن (فُعَيْعِل) فتصبح: كُتَيِّب."
    },
    {
        question: "عند تصغير الاسم المؤنث الثلاثي غير المختوم بتاء التأنيث مثل (شَمْس)، كيف تصبح؟",
        choices: ["شُمَيْس", "شُمَيْسَة", "شُمُوس", "شُوَيْمس"],
        correct: "شُمَيْسَة",
        explanation: "الاسم المؤنث الثلاثي الخالي من علامة التأنيث ترد إليه تاء التأنيث عند التصغير، فنقول في شَمْس: شُمَيْسَة وفي نَفْس: نُفَيْسَة."
    },
    {
        question: "ما تصغير الاسم الخماسي (عُصْفُور)؟",
        choices: ["عُصَيْفِير", "عُصَيْفِر", "عُصَيْفِيرَة", "عَصَافِير"],
        correct: "عُصَيْفِير",
        explanation: "الاسم الخماسي الذي قبل آخره حرف مد (الواو هنا) يصغر على وزن (فُعَيْعِيل) مع قلب حرف المد ياءً، فتصبح عُصْفُور: عُصَيْفِير."
    },
    {
        question: "ما هو تصغير الاسم الثلاثي محذوف اللام أو الأصل مثل كلمة (أَب)؟",
        choices: ["أُبَيّ", "أُبَيْد", "أُبَيّ بفتح الهمزة", "أَبِيّ"],
        correct: "أُبَيّ",
        explanation: "الاسم الثنائي اللفظ (المحذوف الأصل) يُرد إليه الحرف المحذوف عند التصغير (وهو الواو في أب)، فتدمج مع ياء التصغير لتصبح: أُبَيّ."
    },
    {
        question: "ما تصغير الاسم الرباعي (دِرْهَم)؟",
        choices: ["دُرَيْهِم", "دُرَيْهيم", "دُرَاهِم", "دُرَيْهِمَة"],
        correct: "دُرَيْهِم",
        explanation: "الاسم الرباعي المجرد يصغر على وزن ثابت وهو (فُعَيْعِل)، ولذا فإن تصغير دِرْهَم هو دُرَيْهِم."
    },
    {
        question: "كيف نصغر كلمة (رَجُل)؟",
        choices: ["رُجَيْل", "رُوَيْجل", "رُجَيْلة", "رُجَيِّل"],
        correct: "رُجَيْل",
        explanation: "رَجُل هو اسم ثلاثي، يصغر مباشرة بضم أوله وفتح ثانيه وزيادة ياء ساكنة على وزن (فُعَيْل) ليصبح: رُجَيْل."
    },
    {
        question: "ما تصغير كلمة (زَهْرَة)؟",
        choices: ["زُهَيْرَة", "زُهَيْر", "زُوَيْهرة", "أُزَيْهار"],
        correct: "زُهَيْرَة",
        explanation: "الاسم المختوم بتاء التأنيث يصغر صدره (الحروف الأساسية قبل التاء) ثم تعاد التاء في الآخر كما هي، زَهْر تصبح زُهَيْر ثم تعاد التاء: زُهَيْرَة."
    },
    {
        question: "ما هو تصغير الاسم (شَاعِر) الذي ثانيه ألف زائدة؟",
        choices: ["شُوَيْعِر", "شُيَيْعِر", "شُوَيْعِرَة", "شُعَيْر"],
        correct: "شُوَيْعِر",
        explanation: "إذا كان الاسم ثنائه ألف زائدة (مثل اسم الفاعل شَاعِر)، تقلب الألف واواً عند التصغير، فتصبح الكلمة على وزن فُعَيْعِل: شُوَيْعِر."
    },
    {
        question: "ما تصغير كلمة (مِفْتَاح)؟",
        choices: ["مُفَيْتِيح", "مُفَيْتَح", "مُوَيْتيح", "مُفَاتِيح"],
        correct: "مُفَيْتِيح",
        explanation: "مِفْتَاح اسم خماسي ما قبل آخره حرف مد (الألف)، يقلب ياءً ويصغر على وزن (فُعَيْعِيل) ليصبح الناتج الصرفي الصحيح: مُفَيْتِيح."
    }
];

// متغيّرات إدارة حالة اللعبة
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let lives = 3;
let streakCount = 0;
let timerInterval = null;
let timeLeft = 20;
let userAnswersLog = []; // لتخزين إجابات المستخدم للمراجعة اللاحقة

// تأثيرات الصوت الافتراضية والنائبة
const soundCorrect = new Audio('correct.mp3');
const soundWrong = new Audio('wrong.mp3');
const soundFinish = new Audio('finish.mp3');

// دالة لتشغيل الصوت دون إحداث أخطاء في المتصفح إذا كانت الملفات مفقودة
function playSound(audioObject) {
    audioObject.play().catch(() => {
        // تجاهل الخطأ والعمل بصمت في حال غياب الملف الصوتي
    });
}

// عناصر واجهة المستخدم (DOM Elements)
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const reviewScreen = document.getElementById('review-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const reviewBtn = document.getElementById('review-btn');
const reviewBackBtn = document.getElementById('review-back-btn');
const themeToggle = document.getElementById('theme-toggle');

const questionText = document.getElementById('question-text');
const answersGrid = document.getElementById('answers-grid');
const explanationBox = document.getElementById('explanation-box');
const explanationText = document.getElementById('explanation-text');
const streakBanner = document.getElementById('streak-banner');

const currentScoreDisplay = document.getElementById('current-score');
const heartsDisplay = document.getElementById('hearts');
const progressBar = document.getElementById('progress-bar');
const qCurrentDisplay = document.getElementById('q-current');
const qTotalDisplay = document.getElementById('q-total');
const timerRing = document.getElementById('timer-ring');

// عناصر الشاشة النهائية والإحصائيات
const finalScoreDisplay = document.getElementById('final-score');
const percentageText = document.getElementById('percentage-text');
const correctCountDisplay = document.getElementById('correct-count');
const wrongCountDisplay = document.getElementById('wrong-count');
const performanceMsg = document.getElementById('performance-msg');
const fgCircle = document.getElementById('fg-circle');

// لوحة التخزين المحلي في الشاشة الرئيسية
const highScoreDisplay = document.getElementById('high-score');
const attemptsCountDisplay = document.getElementById('attempts-count');
const bestPercentageDisplay = document.getElementById('best-percentage');

// ================= إعداد وتجهيز اللعبة =================

window.addEventListener('DOMContentLoaded', () => {
    loadLocalStats();
    initTheme();
    
    // ربط الأحداث بالأزرار
    startBtn.addEventListener('click', startQuiz);
    restartBtn.addEventListener('click', startQuiz);
    reviewBtn.addEventListener('click', openReviewMode);
    reviewBackBtn.addEventListener('click', showStartScreen);
    themeToggle.addEventListener('click', toggleTheme);
});

// خوارزمية شفل وعشوائية المصفوفات (Fisher-Yates)
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

function loadLocalStats() {
    highScoreDisplay.textContent = localStorage.getItem('arabic_quiz_highScore') || 0;
    attemptsCountDisplay.textContent = localStorage.getItem('arabic_quiz_attempts') || 0;
    bestPercentageDisplay.textContent = (localStorage.getItem('arabic_quiz_bestPercent') || 0) + '%';
}

function updateLocalStats(finalScore, percentage) {
    let currentAttempts = parseInt(localStorage.getItem('arabic_quiz_attempts') || 0);
    localStorage.setItem('arabic_quiz_attempts', currentAttempts + 1);

    let currentHighScore = parseInt(localStorage.getItem('arabic_quiz_highScore') || 0);
    if (finalScore > currentHighScore) {
        localStorage.setItem('arabic_quiz_highScore', finalScore);
    }

    let currentBestPercent = parseInt(localStorage.getItem('arabic_quiz_bestPercent') || 0);
    if (percentage > currentBestPercent) {
        localStorage.setItem('arabic_quiz_bestPercent', percentage);
    }
    
    loadLocalStats();
}

// ================= التحكم بالوضع الداكن والمضيء =================
function initTheme() {
    const savedTheme = localStorage.getItem('quiz-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('quiz-theme', newTheme);
}

// ================= محرك بدء اللعبة والأسئلة =================
function startQuiz() {
    // إعادة تعيين المتغيرات
    score = 0;
    lives = 3;
    streakCount = 0;
    currentQuestionIndex = 0;
    userAnswersLog = [];
    
    // خلط وترتيب الأسئلة وخياراتها برمجياً لضمان عدم التكرار
    currentQuestions = JSON.parse(JSON.stringify(questionsData)); 
    shuffle(currentQuestions);
    currentQuestions.forEach(q => shuffle(q.choices));

    qTotalDisplay.textContent = currentQuestions.length;
    updateHeaderDisplays();
    
    switchScreen(questionScreen);
    loadQuestion();
}

function switchScreen(activeScreen) {
    [startScreen, questionScreen, resultScreen, reviewScreen].forEach(screen => {
        screen.classList.remove('active');
    });
    activeScreen.classList.add('active');
}

function updateHeaderDisplays() {
    currentScoreDisplay.textContent = score;
    qCurrentDisplay.textContent = currentQuestionIndex + 1;
    
    // تحديث القلوب البصرية
    let heartIcons = '';
    for(let i=0; i<3; i++) {
        heartIcons += (i < lives) ? '❤️' : '🖤';
    }
    heartsDisplay.textContent = heartIcons;

    // تحديث شريط التقدم الانسيابي
    const progressPercent = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
}

function loadQuestion() {
    if (currentQuestionIndex >= currentQuestions.length || lives <= 0) {
        endQuiz();
        return;
    }

    updateHeaderDisplays();
    explanationBox.classList.add('hidden');
    
    const currentQuestion = currentQuestions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    
    // تفريغ وبناء شبكة الأزرار الأربعة
    answersGrid.innerHTML = '';
    currentQuestion.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = choice;
        button.tabIndex = 0;
        button.addEventListener('click', () => handleAnswerSelection(button, choice));
        answersGrid.appendChild(button);
    });

    // إعادة ضبط وبدء عداد الـ 20 ثانية
    resetTimer();
}

// ================= نظام الميقاتي (Timer) =================
function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 20;
    timerRing.textContent = timeLeft;
    timerRing.classList.remove('timer-warning');

    timerInterval = setInterval(() => {
        timeLeft--;
        timerRing.textContent = timeLeft;

        if (timeLeft <= 5) {
            timerRing.classList.add('timer-warning');
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

// ================= معالجة إجابات واختيارات اللاعب =================
function handleAnswerSelection(selectedButton, selectedChoice) {
    clearInterval(timerInterval);
    
    const currentQuestion = currentQuestions[currentQuestionIndex];
    const allButtons = answersGrid.querySelectorAll('.answer-btn');
    
    // تعطيل كافة الأزرار لمنع النقر المتعدد
    allButtons.forEach(btn => btn.disabled = true);

    const isCorrect = (selectedChoice === currentQuestion.correct);
    
    // حفظ تفاصيل الإجابة لطور المراجعة اللاحق
    userAnswersLog.push({
        question: currentQuestion.question,
        userAnswer: selectedChoice,
        correctAnswer: currentQuestion.correct,
        explanation: currentQuestion.explanation,
        isCorrect: isCorrect
    });

    if (isCorrect) {
        selectedButton.classList.add('correct');
        score += 10;
        streakCount++;
        playSound(soundCorrect);

        // ميزة الجيميفيكيشن (Streak Bonus)
        if (streakCount >= 3) {
            score += 5;
            streakBanner.classList.remove('hidden');
            setTimeout(() => streakBanner.classList.add('hidden'), 1800);
        }
    } else {
        selectedButton.classList.add('wrong');
        streakCount = 0; // كسر التتالي
        lives--;
        playSound(soundWrong);
        
        // إبراز الإجابة الصحيحة باللون الأخضر لمساعدة الطالب بلمحة سريعة
        allButtons.forEach(btn => {
            if (btn.textContent === currentQuestion.correct) {
                btn.classList.add('correct');
            }
        });
    }

    // عرض صندوق الشرح
    explanationText.textContent = currentQuestion.explanation;
    explanationBox.classList.remove('hidden');

    // الانتقال التلقائي بعد ثانيتين (2000 مللي ثانية)
    currentQuestionIndex++;
    setTimeout(loadQuestion, 2000);
}

function handleTimeOut() {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    const allButtons = answersGrid.querySelectorAll('.answer-btn');
    
    allButtons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === currentQuestion.correct) {
            btn.classList.add('correct');
        }
    });

    userAnswersLog.push({
        question: currentQuestion.question,
        userAnswer: "انتهى الوقت ولم تجب",
        correctAnswer: currentQuestion.correct,
        explanation: currentQuestion.explanation,
        isCorrect: false
    });

    streakCount = 0;
    lives--;
    playSound(soundWrong);

    explanationText.textContent = "انتهى الوقت المحدد للإجابة! " + currentQuestion.explanation;
    explanationBox.classList.remove('hidden');

    currentQuestionIndex++;
    setTimeout(loadQuestion, 2000);
}

// ================= شاشة النتيجة النهائية والتقييم =================
function endQuiz() {
    clearInterval(timerInterval);
    playSound(soundFinish);
    
    // حساب الإحصائيات
    const totalQuestions = currentQuestions.length;
    const correctAnswers = userAnswersLog.filter(item => item.isCorrect).length;
    const wrongAnswers = totalQuestions - correctAnswers;
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);

    // تحديث النصوص في الواجهة
    finalScoreDisplay.textContent = score;
    correctCountDisplay.textContent = correctAnswers;
    wrongCountDisplay.textContent = wrongAnswers;
    percentageText.textContent = `${percentage}%`;

    // رسائل الأداء الديناميكية والتفاعلية بناء على النسبة
    if (percentage >= 90) {
        performanceMsg.textContent = "ممتاز 🌟";
    } else if (percentage >= 75) {
        performanceMsg.textContent = "جيد جداً 🎉";
    } else if (percentage >= 50) {
        performanceMsg.textContent = "جيد 👍";
    } else {
        performanceMsg.textContent = "تحتاج إلى مزيد من الممارسة 📚";
    }

    // تشغيل أنميشن العداد الدائري للنتيجة
    // المحيط الخاص بالدائرة في CSS يساوي 283 تقريباً
    const offset = 283 - (283 * percentage) / 100;
    fgCircle.style.strokeDashoffset = offset;

    // تفعيل تأثير الكونفيتي إذا نجح بنسبة 80% أو أكثر
    if (percentage >= 80) {
        triggerConfetti();
    }

    // حفظ البيانات محلياً في المتصفح
    updateLocalStats(score, percentage);
    switchScreen(resultScreen);
}

// توليد تأثيرات قصاصات الورق الملونة (Confetti) بشكل طبيعي دون مكاتب خارجية
function triggerConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';
    const colors = ['#4a00e0', '#8e2de2', '#2ec4b6', '#e63946', '#ffb703'];
    
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 1 + 's';
        container.appendChild(confetti);
    }
    
    // تنظيف الحاوية بعد 5 ثوانٍ تلقائياً لضمان خفة الأداء
    setTimeout(() => { container.innerHTML = ''; }, 5000);
}

// ================= وضع مراجعة الإجابات التفصيلي =================
function openReviewMode() {
    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = '';

    userAnswersLog.forEach((item, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        
        const statusText = item.isCorrect ? '<span class="green-text">[إجابة صحيحة]</span>' : '<span class="red-text">[إجابة خاطئة]</span>';

        reviewItem.innerHTML = `
            <h4>س${index + 1}: ${item.question} ${statusText}</h4>
            <div class="review-ans-info">إجابتك: <strong>${item.userAnswer}</strong></div>
            <div class="review-ans-info">الإجابة الصحيحة: <strong class="green-text">${item.correctAnswer}</strong></div>
            <p style="font-size:0.9rem; margin-top:5px; opacity:0.85;">💡 <strong>التوضيح:</strong> ${item.explanation}</p>
        `;
        reviewList.appendChild(reviewItem);
    });

    switchScreen(reviewScreen);
}

function showStartScreen() {
    switchScreen(startScreen);
}