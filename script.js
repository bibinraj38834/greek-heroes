const quizData = [
    {
        question: "What motivates you the most?",
        options: [
            { text: "Proving my strength in difficult challenges", types: ["brave_warrior"] },
            { text: "Solving problems with intelligence", types: ["wise_thinker"] },
            { text: "Leading others and being in control", types: ["powerful_god"] },
            { text: "Experiencing love and emotions deeply", types: ["love_beauty"] },
            { text: "Living freely and following my own path", types: ["nature_independent"] },
            { text: "Protecting people and standing for justice", types: ["brave_warrior", "wise_thinker"] }
        ]
    },
    {
        question: "In a dangerous situation you would…",
        options: [
            { text: "Fight immediately without fear", types: ["brave_warrior"] },
            { text: "Think of a clever plan first", types: ["wise_thinker"] },
            { text: "Take charge and command everyone", types: ["powerful_god"] },
            { text: "Try to calm people emotionally", types: ["love_beauty"] },
            { text: "Find a creative or unusual solution", types: ["nature_independent"] },
            { text: "Protect the weaker people first", types: ["brave_warrior", "nature_independent"] }
        ]
    },
    {
        question: "Which quality do you value the most?",
        options: [
            { text: "Strength", types: ["brave_warrior"] },
            { text: "Wisdom", types: ["wise_thinker"] },
            { text: "Power", types: ["powerful_god"] },
            { text: "Beauty", types: ["love_beauty"] },
            { text: "Freedom", types: ["nature_independent"] },
            { text: "Loyalty", types: ["brave_warrior", "powerful_god"] }
        ]
    },
    {
        question: "If you were famous, it would most likely be for…",
        options: [
            { text: "Incredible physical achievements", types: ["brave_warrior"] },
            { text: "Brilliant ideas and strategies", types: ["wise_thinker"] },
            { text: "Being a powerful leader", types: ["powerful_god"] },
            { text: "Charm and attraction", types: ["love_beauty"] },
            { text: "Living independently and boldly", types: ["nature_independent"] },
            { text: "Helping and protecting others", types: ["wise_thinker", "nature_independent"] }
        ]
    },
    {
        question: "Which place sounds most appealing to you?",
        options: [
            { text: "A battlefield where legends are made", types: ["brave_warrior"] },
            { text: "A library or place full of knowledge", types: ["wise_thinker"] },
            { text: "A royal palace or throne room", types: ["powerful_god"] },
            { text: "A romantic city full of art and beauty", types: ["love_beauty"] },
            { text: "A forest or natural landscape", types: ["nature_independent"] },
            { text: "A place where people need protection", types: ["brave_warrior", "powerful_god"] }
        ]
    },
    {
        question: "Your friends usually see you as…",
        options: [
            { text: "Brave and daring", types: ["brave_warrior"] },
            { text: "Intelligent and thoughtful", types: ["wise_thinker"] },
            { text: "Dominant and confident", types: ["powerful_god"] },
            { text: "Charming and emotional", types: ["love_beauty"] },
            { text: "Independent and adventurous", types: ["nature_independent"] },
            { text: "Reliable and protective", types: ["wise_thinker", "brave_warrior"] }
        ]
    },
    {
        question: "How do you deal with enemies?",
        options: [
            { text: "Defeat them with strength", types: ["brave_warrior"] },
            { text: "Outsmart them with strategy", types: ["wise_thinker"] },
            { text: "Show them your authority", types: ["powerful_god"] },
            { text: "Win them over emotionally", types: ["love_beauty"] },
            { text: "Avoid them and move freely", types: ["nature_independent"] },
            { text: "Stand firm and defend others", types: ["brave_warrior", "wise_thinker"] }
        ]
    },
    {
        question: "Your ideal reputation would be…",
        options: [
            { text: "Legendary warrior", types: ["brave_warrior"] },
            { text: "Great thinker", types: ["wise_thinker"] },
            { text: "Powerful ruler", types: ["powerful_god"] },
            { text: "Symbol of love and beauty", types: ["love_beauty"] },
            { text: "Free spirit", types: ["nature_independent"] },
            { text: "Guardian or protector", types: ["brave_warrior", "powerful_god"] }
        ]
    },
    {
        question: "Which ability would you choose?",
        options: [
            { text: "Superhuman strength", types: ["brave_warrior"] },
            { text: "Extraordinary intelligence", types: ["wise_thinker"] },
            { text: "Control over others", types: ["powerful_god"] },
            { text: "The power to attract people", types: ["love_beauty"] },
            { text: "Freedom to travel anywhere instantly", types: ["nature_independent"] },
            { text: "Ability to protect everyone", types: ["wise_thinker", "nature_independent", "brave_warrior"] }
        ]
    },
    {
        question: "What kind of story would you want to live in?",
        options: [
            { text: "An epic battle adventure", types: ["brave_warrior"] },
            { text: "A clever journey full of puzzles", types: ["wise_thinker"] },
            { text: "A story about kings and power", types: ["powerful_god"] },
            { text: "A romantic drama", types: ["love_beauty"] },
            { text: "A wild adventure in nature", types: ["nature_independent"] },
            { text: "A heroic mission to protect people", types: ["brave_warrior", "wise_thinker"] }
        ]
    }
];

const archetypes = {
    "brave_warrior": {
        title: "Brave Warrior & Heroic Leader",
        icon: "⚔️",
        desc: "Bold heroes who rely on strength and courage.",
        hook: "You face challenges head-on and never back down from a fight.",
        mirror: "You tend to value honor, prove your worth through action, and lead by example.",
        truth: "Sometimes, your desire to be strong makes it hard for you to ask for help when you need it.",
        intro: "That’s why your personality aligns with...",
        characters: [
            { "name": "Achilles", "imageSrc": "assets/achilles.png" },
            { "name": "Heracles", "imageSrc": "assets/hercules.png" },
            { "name": "Perseus", "imageSrc": "assets/perseus.png" },
            { "name": "Theseus", "imageSrc": "assets/theseus.png" }
        ]
    },
    "wise_thinker": {
        title: "Wise & Strategic Thinker",
        icon: "🦉",
        desc: "Characters who solve problems using intelligence and strategy.",
        hook: "You believe that the mind is the sharpest weapon of all.",
        mirror: "You tend to analyze situations before acting and value knowledge and cleverness over brute force.",
        truth: "Sometimes, you overthink things and forget to let your instincts take over.",
        intro: "That’s why your personality aligns with...",
        characters: [
            { "name": "Athena", "imageSrc": "assets/athena.png" },
            { "name": "Odysseus", "imageSrc": "assets/odysseus.png" },
            { "name": "Apollo", "imageSrc": "assets/apollo.png" },
            { "name": "Prometheus", "imageSrc": "assets/prometheus.png" }
        ]
    },
    "powerful_god": {
        title: "Powerful & Dominant God",
        icon: "⚡",
        desc: "Strong figures who command power and control.",
        hook: "You are a natural leader who commands respect wherever you go.",
        mirror: "You tend to take charge in difficult situations and aren't afraid to exert your authority.",
        truth: "Sometimes, your need for control can make you intimidating or blind to others' perspectives.",
        intro: "That’s why your personality aligns with...",
        characters: [
            { "name": "Zeus", "imageSrc": "assets/Zeus.png" },
            { "name": "Poseidon", "imageSrc": "assets/poseidon.png" },
            { "name": "Hades", "imageSrc": "assets/hades.png" },
            { "name": "Ares", "imageSrc": "assets/Ares.png" }
        ]
    },
    "love_beauty": {
        title: "Love & Beauty",
        icon: "🌹",
        desc: "Characters connected with love, attraction, and romance.",
        hook: "You see the world through a lens of passion and aesthetics.",
        mirror: "You tend to forge deep emotional connections and naturally draw people towards you.",
        truth: "Sometimes, you let your heart dictate your choices even when logic suggests otherwise.",
        intro: "That’s why your personality aligns with...",
        characters: [
            { "name": "Aphrodite", "imageSrc": "assets/aphrodite.png" },
            { "name": "Eros", "imageSrc": "assets/eros.png" },
            { "name": "Paris", "imageSrc": "assets/paris.png" },
            { "name": "Helen of Troy", "imageSrc": "assets/helen.png" }
        ]
    },
    "nature_independent": {
        title: "Independent & Nature-Oriented",
        icon: "🌿",
        desc: "Free-spirited and adaptable characters connected with nature and freedom.",
        hook: "You are a free spirit who thrives without boundaries.",
        mirror: "You tend to seek your own path, find peace in nature, and value your personal freedom above all.",
        truth: "Sometimes, your fierce independence makes you distance yourself from those who want to be close to you.",
        intro: "That’s why your personality aligns with...",
        characters: [
            { "name": "Artemis", "imageSrc": "assets/Artemis.png" },
            { "name": "Demeter", "imageSrc": "assets/demeter.png" },
            { "name": "Persephone", "imageSrc": "assets/persephone.png" },
            { "name": "Hermes", "imageSrc": "assets/hermes.png" }
        ]
    }
};

let currentQuestionIndex = 0;
let userGender = null;
// Initialize scores dynamically
let scores = {};
let currentSelections = []; // Track current question selections
let userAnswers = []; // Store all user answers by index

function resetScores() {
    scores = {};
    for (const key in archetypes) {
        scores[key] = 0;
    }
}
resetScores();

// DOM Elements
const questionText = document.getElementById("questionText");
const optionsGrid = document.getElementById("optionsGrid");
const progressFill = document.getElementById("progressFill");
const questionCounter = document.getElementById("questionCounter");
const resultModal = document.getElementById("resultModal");
const resultIcon = document.getElementById("resultIcon");
const resultImage = document.getElementById("resultImage");
const resultDescription = document.getElementById("resultDescription");
const restartBtn = document.getElementById("restartBtn");
const topShareBtn = document.getElementById("topShareBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

// New Story Elements
const analyzingLoader = document.getElementById("analyzingLoader");
const storyContainer = document.getElementById("storyContainer");
const storyText = document.getElementById("storyText");
const finalResult = document.getElementById("finalResult");

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsGrid.innerHTML = "";

    currentSelections = []; // Reset selections for new question (will be overwritten if history exists)

    // Restore previous answers if they exist
    if (userAnswers[currentQuestionIndex]) {
        currentSelections = [...userAnswers[currentQuestionIndex]];
    }

    updateNextButtonState();
    updatePrevButtonState();

    currentQuestion.options.forEach(option => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.textContent = option.text;

        // Check if this option was previously selected
        if (currentSelections.some(sel => sel.text === option.text)) {
            btn.classList.add("selected");
        }

        btn.addEventListener("click", (e) => toggleOption(btn, option));
        optionsGrid.appendChild(btn);
    });

    updateProgress();

    // Hide Next button initially
    nextBtn.classList.add("hidden");
    nextBtn.disabled = true;
}

function toggleOption(btn, option) {
    const isSelected = btn.classList.contains("selected");

    // Clear all previous selections
    const allButtons = optionsGrid.querySelectorAll('.option-btn');
    allButtons.forEach(b => b.classList.remove('selected'));
    currentSelections = [];

    if (!isSelected) {
        btn.classList.add("selected");
        currentSelections.push(option);
    }

    updateNextButtonState();
}

function updateNextButtonState() {
    if (currentSelections.length > 0) {
        nextBtn.classList.remove("hidden");
        nextBtn.disabled = false;
    } else {
        nextBtn.classList.add("hidden");
        nextBtn.disabled = true;
    }
}

function updatePrevButtonState() {
    if (currentQuestionIndex > 0) {
        prevBtn.classList.remove("hidden");
    } else {
        prevBtn.classList.add("hidden");
    }
}

function nextQuestion() {
    if (currentSelections.length === 0) return;

    // Save selections for this question
    userAnswers[currentQuestionIndex] = currentSelections;

    // Track Question Answer
    const currentQuestion = quizData[currentQuestionIndex];
    trackEvent('question_answered', {
        question_id: currentQuestionIndex + 1,
        question_text: currentQuestion.question,
        selected_options: currentSelections.map(s => s.text).join(', '),
        selected_archetypes: currentSelections.flatMap(s => s.types).join(', ')
    });

    currentQuestionIndex++;

    // Smart Lazy Preload: Start downloading images after user completes the first question
    if (currentQuestionIndex === 1) {
        preloadImages();
    }

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function updateProgress() {
    const progress = ((currentQuestionIndex) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
}

async function showResult() {
    // 0. Calculate Final Scores
    resetScores();

    // Flatten all answers and calculate score
    userAnswers.forEach((selections) => {
        selections.forEach(option => {
            option.types.forEach(type => {
                if (scores.hasOwnProperty(type)) {
                    scores[type]++;
                }
            });
        });
    });

    // 1. Determine Archetype
    let maxScore = 0;
    let resultType = "brave_warrior";
    let candidates = [];

    for (const [type, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            candidates = [type];
        } else if (score === maxScore) {
            candidates.push(type);
        }
    }

    if (candidates.length > 0) {
        resultType = candidates[Math.floor(Math.random() * candidates.length)];
    }

    const result = archetypes[resultType];

    const character = result.characters[Math.floor(Math.random() * result.characters.length)];

    // 2. Prepare Final Result Content (Hidden)
    // Show Image if available
    if (character.imageSrc) {
        resultImage.src = character.imageSrc;
        resultImage.classList.remove("hidden");
        document.getElementById("emojiContainer").classList.add("hidden");
    } else {
        resultIcon.textContent = result.icon;
        document.getElementById("emojiContainer").classList.remove("hidden");
        resultImage.classList.add("hidden");
    }

    const resultHTML = `
        <strong>${result.title}</strong>
        ${result.desc}
    `;
    resultDescription.innerHTML = resultHTML;

    // 3. Start Animation Sequence
    resultModal.classList.remove("hidden");

    // Reset Views
    analyzingLoader.classList.remove("hidden");
    storyContainer.classList.add("hidden");
    finalResult.classList.add("hidden");
    topShareBtn.classList.add("hidden"); // Hide share until end

    // Step A: Analyzing (2000ms)
    await delay(2000);
    analyzingLoader.classList.add("hidden");

    // Step B: Storytelling
    storyContainer.classList.remove("hidden");

    const storySequence = [
        result.hook,
        `${result.intro} <br><strong>${character.name}</strong>`
    ];

    for (const text of storySequence) {
        storyText.innerHTML = text;
        storyText.classList.remove("visible");

        // Fade In
        await delay(100);
        storyText.classList.add("visible");

        // Read Time (adjust based on length, min 2s)
        await delay(3000);

        // Fade Out
        storyText.classList.remove("visible");
        await delay(500);
    }

    // Step C: Final Reveal
    storyContainer.classList.add("hidden");
    finalResult.classList.remove("hidden");
    topShareBtn.classList.remove("hidden");

    // Track Quiz Completion
    trackEvent('quiz_complete', {
        result_archetype: resultType,
        result_title: result.title,
        character_name: character.name
    });
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function restartQuiz() {
    window.location.reload();
}

// Event Listeners
restartBtn.addEventListener("click", restartQuiz);
nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", prevQuestion);

topShareBtn.addEventListener("click", async () => {
    const description = resultDescription.textContent;
    // Extract title (first line) from description
    const title = description.split('\n')[0];
    const shareText = `I got "${title}"! 💘\nFind your archetype here:`;
    const url = window.location.href;

    // Track Share Click
    trackEvent('share_result', { method: navigator.share ? 'native_share' : 'clipboard_copy' });

    if (navigator.share) {
        try {
            await navigator.share({
                title: "My Archetype",
                text: shareText,
                url: url
            });
        } catch (err) {
            console.log("Error sharing:", err);
        }
    } else {
        // Fallback
        navigator.clipboard.writeText(`${shareText} ${url}`);

        // Visual feedback on the button
        const originalContent = topShareBtn.innerHTML;
        topShareBtn.innerHTML = "✅"; // Simple checkmark feedback
        setTimeout(() => {
            topShareBtn.innerHTML = originalContent;
        }, 2000);

        // Optional: Open Twitter intent
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
        window.open(twitterUrl, '_blank');
    }
});

window.addEventListener("click", (event) => {
    if (event.target === resultModal) {
        restartQuiz();
    }
});

// Initialize
loadQuestion();

// Analytics Helper
function trackEvent(eventName, params = {}) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, params);
    } else {
        console.log('Analytics Event:', eventName, params);
    }
}



function preloadImages() {
    console.log("Starting background image preload...");
    for (const key in archetypes) {
        if (archetypes.hasOwnProperty(key)) {
            const characters = archetypes[key].characters;
            characters.forEach(character => {
                if (character.imageSrc) {
                    const img = new Image();
                    img.src = character.imageSrc;
                }
            });
        }
    }
}
