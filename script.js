// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    
    if (document.documentElement.classList.contains('dark')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
    
    // Save theme preference
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
});

// Check for saved theme preference
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Language Selector
const languageSelector = document.getElementById('language-selector');

languageSelector.addEventListener('change', (e) => {
    const selectedLang = e.target.value;
    
    // For demonstration - in a real implementation, this would change the content
    alert(`Language changed to ${selectedLang.toUpperCase()}. In a real implementation, this would update all text content.`);
    
    // For RTL languages like Arabic
    if (selectedLang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
        document.documentElement.classList.add('language-arabic');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', selectedLang);
        document.documentElement.classList.remove('language-arabic');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
        }
    });
});

// Interactive Map Dots
document.querySelectorAll('.pulse-dot').forEach(dot => {
    dot.addEventListener('click', function() {
        const governorate = this.getAttribute('data-governorate');
        alert(`Showing details for ${governorate.charAt(0).toUpperCase() + governorate.slice(1)} governorate. In a full implementation, this would display detailed information.`);
    });
});

// Audio Playback for Dialect Words
document.querySelectorAll('.play-audio').forEach(button => {
    button.addEventListener('click', function() {
        const word = this.getAttribute('data-word');
        alert(`Playing audio pronunciation for: ${word}`);
        // In a real implementation, this would play an audio file
    });
});

// AI Quiz Functionality
const quizModal = document.getElementById('quiz-modal');
const startQuizButton = document.getElementById('start-quiz');
const closeQuizButton = document.getElementById('close-quiz');
const quizContent = document.getElementById('quiz-content');
const quizQuestions = document.getElementById('quiz-questions');
const nextQuestionButton = document.getElementById('next-question');
const prevQuestionButton = document.getElementById('prev-question');
const quizResult = document.getElementById('quiz-result');
const restartQuizButton = document.getElementById('restart-quiz');

const questions = [
    {
        question: "What's your ideal weekend activity?",
        options: [
            { text: "Exploring historical sites", value: "history" },
            { text: "Relaxing at the beach", value: "beach" },
            { text: "Hiking in nature", value: "nature" },
            { text: "Shopping in bustling markets", value: "city" }
        ]
    },
    {
        question: "What type of climate do you prefer?",
        options: [
            { text: "Mediterranean with mild winters", value: "mediterranean" },
            { text: "Hot and dry desert climate", value: "desert" },
            { text: "Mountainous with cooler temperatures", value: "mountain" },
            { text: "Coastal with sea breezes", value: "coastal" }
        ]
    },
    {
        question: "What's your favorite type of food?",
        options: [
            { text: "Traditional dishes with rich flavors", value: "traditional" },
            { text: "Fresh seafood", value: "seafood" },
            { text: "Spicy and hearty meals", value: "spicy" },
            { text: "Light and healthy options", value: "light" }
        ]
    }
];

let currentQuestion = 0;
let userAnswers = [];

startQuizButton.addEventListener('click', () => {
    quizModal.classList.remove('hidden');
    showQuestion(0);
});

closeQuizButton.addEventListener('click', () => {
    quizModal.classList.add('hidden');
    resetQuiz();
});

nextQuestionButton.addEventListener('click', () => {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion(currentQuestion);
    } else {
        showResult();
    }
});

prevQuestionButton.addEventListener('click', () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
    }
});

restartQuizButton.addEventListener('click', () => {
    resetQuiz();
    showQuestion(0);
});

function showQuestion(index) {
    quizQuestions.innerHTML = '';
    quizResult.classList.add('hidden');
    quizContent.classList.remove('hidden');
    
    const question = questions[index];
    const questionElement = document.createElement('div');
    questionElement.innerHTML = `
        <h4 class="font-medium text-gray-800 dark:text-white mb-3">${question.question}</h4>
        <div class="space-y-2">
            ${question.options.map((option, i) => `
                <label class="flex items-center p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                    <input type="radio" name="quiz-answer" value="${option.value}" class="mr-3">
                    <span class="text-gray-700 dark:text-gray-300">${option.text}</span>
                </label>
            `).join('')}
        </div>
    `;
    quizQuestions.appendChild(questionElement);
    
    // Update button text
    if (index === questions.length - 1) {
        nextQuestionButton.textContent = 'See Result';
    } else {
        nextQuestionButton.textContent = 'Next Question';
    }
    
    // Show/hide previous button
    if (index > 0) {
        prevQuestionButton.classList.remove('hidden');
    } else {
        prevQuestionButton.classList.add('hidden');
    }
    
    // Pre-select if user already answered this question
    if (userAnswers[index]) {
        const selectedOption = document.querySelector(`input[value="${userAnswers[index]}"]`);
        if (selectedOption) selectedOption.checked = true;
    }
    
    // Add event listeners to options
    document.querySelectorAll('input[name="quiz-answer"]').forEach(radio => {
        radio.addEventListener('change', function() {
            userAnswers[currentQuestion] = this.value;
        });
    });
}

function showResult() {
    quizContent.classList.add('hidden');
    quizResult.classList.remove('hidden');
    
    // Simple result calculation based on answers
    const cityResults = {
        'tunis': 0,
        'sousse': 0,
        'tataouine': 0,
        'bizerte': 0
    };
    
    // Map answers to cities
    userAnswers.forEach(answer => {
        if (answer === 'history' || answer === 'city' || answer === 'traditional') {
            cityResults.tunis++;
        }
        if (answer === 'beach' || answer === 'coastal' || answer === 'seafood') {
            cityResults.sousse++;
        }
        if (answer === 'nature' || answer === 'desert' || answer === 'spicy') {
            cityResults.tataouine++;
        }
        if (answer === 'mountain' || answer === 'mediterranean' || answer === 'light') {
            cityResults.bizerte++;
        }
    });
    
    // Find the city with highest score
    let maxScore = 0;
    let resultCity = 'tunis';
    
    for (const city in cityResults) {
        if (cityResults[city] > maxScore) {
            maxScore = cityResults[city];
            resultCity = city;
        }
    }
    
    // Display result
    const cityNames = {
        'tunis': 'Tunis',
        'sousse': 'Sousse',
        'tataouine': 'Tataouine',
        'bizerte': 'Bizerte'
    };
    
    const cityDescriptions = {
        'tunis': 'Your personality matches the vibrant capital city of Tunis! You appreciate history, culture, and the energy of city life.',
        'sousse': 'Your personality matches the beautiful coastal city of Sousse! You love the beach, relaxation, and fresh seafood.',
        'tataouine': 'Your personality matches the unique desert city of Tataouine! You appreciate nature, adventure, and authentic experiences.',
        'bizerte': 'Your personality matches the picturesque city of Bizerte! You enjoy mild climates, natural beauty, and tranquil settings.'
    };
    
    document.getElementById('result-city').textContent = cityNames[resultCity];
    document.getElementById('result-description').textContent = cityDescriptions[resultCity];
}

function resetQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    nextQuestionButton.textContent = 'Start Quiz';
    prevQuestionButton.classList.add('hidden');
}

// Recipe submission
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Submit Recipe')) {
        button.addEventListener('click', () => {
            alert('Thank you for your recipe submission! Our team will review it and add it to the collection if appropriate.');
        });
    }
});

// Volunteer signup
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Join Us')) {
        button.addEventListener('click', () => {
            alert('Thank you for your interest in volunteering! We will contact you with more information.');
        });
    }
});