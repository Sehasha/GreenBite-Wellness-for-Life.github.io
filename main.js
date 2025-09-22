// Health Tips Auto-rotation with Date-based Logic - FIXED VERSION
const healthTips = [
    {
        icon: '💧',
        title: 'Stay Hydrated',
        content: 'Drink at least 8 glasses of water daily. Start your morning with a glass of water to kickstart your metabolism.'
    },
    {
        icon: '🥗',
        title: 'Eat the Rainbow',
        content: 'Include colorful fruits and vegetables in your meals. Different colors provide different nutrients and antioxidants.'
    },
    {
        icon: '🚶',
        title: 'Move More',
        content: 'Take short walks throughout the day. Even 10 minutes of walking can boost your energy and improve circulation.'
    },
    {
        icon: '😴',
        title: 'Quality Sleep',
        content: 'Aim for 7-9 hours of sleep nightly. Create a relaxing bedtime routine and avoid screens before bed.'
    },
    {
        icon: '🧘',
        title: 'Mindful Moments',
        content: 'Take 5 minutes daily for deep breathing or meditation. It helps reduce stress and improve focus.'
    },
    {
        icon: '🥜',
        title: 'Healthy Snacking',
        content: 'Choose nuts, fruits, or yogurt over processed snacks. Prepare healthy snacks in advance to avoid temptation.'
    },
    {
        icon: '☀️',
        title: 'Get Sunlight',
        content: 'Spend 15-20 minutes in morning sunlight for natural vitamin D and better sleep cycles.'
    },
    {
        icon: '🍎',
        title: 'Portion Control',
        content: 'Use smaller plates and bowls to naturally reduce portion sizes. Listen to your hunger and fullness cues.'
    },
    {
        icon: '🏃',
        title: 'Active Lifestyle',
        content: 'Take stairs instead of elevators. Park farther away or get off the bus one stop early for extra steps.'
    },
    {
        icon: '🌿',
        title: 'Reduce Stress',
        content: 'Practice gratitude daily. Write down three things you are grateful for each morning or evening.'
    }
];

// Auto-rotating slogans for hero section
const heroSlogans = [
    "Healthy Living, One Bite at a Time",
    "Nourish Your Body, Feed Your Soul",
    "Wellness Made Simple and Delicious",
    "Transform Your Health Journey Today",
    "Balanced Nutrition, Balanced Life"
];

let currentSloganIndex = 0;
let tipRotationInterval = null;

// FIXED: Stable health tips display - no disappearing
function displayDailyTips() {
    const tipsContainer = document.getElementById('health-tips');
    if (!tipsContainer) return;

    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    
    // Select 3 tips based on the day - Assignment requirement for date-based logic
    const selectedTips = [];
    for (let i = 0; i < 3; i++) {
        const tipIndex = (dayOfYear + i) % healthTips.length;
        selectedTips.push(healthTips[tipIndex]);
    }

    // Create stable HTML structure - no animations that cause disappearing
    tipsContainer.innerHTML = selectedTips.map((tip, index) => `
        <div class="tip-card stable-tip" data-tip-index="${index}">
            <div class="tip-icon">${tip.icon}</div>
            <h3>${tip.title}</h3>
            <p>${tip.content}</p>
        </div>
    `).join('');

    // FIXED: Gentle highlight rotation instead of hiding/showing
    let currentHighlightIndex = 0;
    
    // Clear any existing interval
    if (tipRotationInterval) {
        clearInterval(tipRotationInterval);
    }
    
    tipRotationInterval = setInterval(() => {
        const cards = tipsContainer.querySelectorAll('.tip-card');
        if (cards.length === 0) {
            clearInterval(tipRotationInterval);
            return;
        }

        // Remove highlight from all cards
        cards.forEach(card => card.classList.remove('highlight'));
        
        // Add gentle highlight to current card
        if (cards[currentHighlightIndex]) {
            cards[currentHighlightIndex].classList.add('highlight');
        }

        currentHighlightIndex = (currentHighlightIndex + 1) % cards.length;
    }, 3000); // Highlight changes every 3 seconds
}

// Auto-rotating hero slogans
function rotateSlogans() {
    const sloganElement = document.getElementById('slogan');
    if (!sloganElement) return;

    setInterval(() => {
        currentSloganIndex = (currentSloganIndex + 1) % heroSlogans.length;
        
        // Smooth transition
        sloganElement.style.transition = 'opacity 0.5s ease';
        sloganElement.style.opacity = '0';
        
        setTimeout(() => {
            sloganElement.textContent = heroSlogans[currentSloganIndex];
            sloganElement.style.opacity = '1';
        }, 500);
    }, 4000);
}

// Daily Challenge with Date-based Logic
function updateDailyChallenge() {
    const challenges = [
        "Take a 10-minute walk during your lunch break",
        "Drink an extra glass of water between meals", 
        "Do 20 jumping jacks when you wake up",
        "Try a new healthy recipe today",
        "Practice 5 minutes of deep breathing",
        "Replace one snack with a piece of fruit",
        "Take the stairs instead of the elevator",
        "Do 10 pushups (modify as needed)",
        "Eat your lunch mindfully without distractions",
        "Go to bed 15 minutes earlier tonight",
        "Stand up and stretch every hour",
        "Try a 5-minute meditation",
        "Add extra vegetables to one meal",
        "Walk or bike instead of driving for a short trip",
        "Do 30 seconds of planks",
        "Drink herbal tea instead of sugary drinks",
        "Take deep breaths during stressful moments",
        "Prepare a healthy snack for tomorrow",
        "Do some light yoga stretches",
        "Express gratitude to someone special",
        "Try a new physical activity",
        "Limit screen time before bed",
        "Make your own healthy smoothie",
        "Do wall push-ups during TV commercials",
        "Practice good posture throughout the day",
        "Smile at five strangers today",
        "Try eating with your non-dominant hand",
        "Do jumping jacks during TV ad breaks",
        "Prepare tomorrow's healthy lunch tonight",
        "End the day with positive affirmations",
        "Do gentle neck and shoulder rolls"
    ];

    const today = new Date();
    const dayIndex = today.getDate() % challenges.length;
    const challengeText = document.getElementById('challenge-text');
    const challengeComplete = document.getElementById('challenge-complete');
    
    if (challengeText) {
        challengeText.textContent = challenges[dayIndex];
    }

    if (challengeComplete) {
        const todayKey = `challenge-${today.toDateString()}`;
        
        try {
            const completedToday = localStorage.getItem(todayKey);
            challengeComplete.checked = completedToday === 'true';
        } catch (e) {
            challengeComplete.checked = false;
        }
        
        challengeComplete.addEventListener('change', () => {
            try {
                localStorage.setItem(todayKey, challengeComplete.checked.toString());
            } catch (e) {
                window.challengeCompleted = challengeComplete.checked;
            }
            
            if (challengeComplete.checked) {
                showSuccessMessage('Challenge completed! Great job!');
                const challengeCard = challengeComplete.closest('.challenge-card');
                if (challengeCard) {
                    challengeCard.classList.add('completed');
                    setTimeout(() => challengeCard.classList.remove('completed'), 2000);
                }
            }
        });
    }
}

// Success message function
function showSuccessMessage(message = 'Great job!') {
    const existingMsg = document.getElementById('temp-success-message');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    const successMsg = document.createElement('div');
    successMsg.id = 'temp-success-message';
    successMsg.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
        z-index: 3000;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    successMsg.textContent = message;
    document.body.appendChild(successMsg);
    
    setTimeout(() => {
        if (successMsg.parentNode) {
            successMsg.remove();
        }
    }, 3000);
}

// Mobile menu initialization
function initializeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            hamburger.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
                hamburger.classList.remove('active');
            });
        });
    }
}

// Newsletter form handler with localStorage storage
function handleNewsletterForm(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email) {
            try {
                let subscribedEmails = JSON.parse(localStorage.getItem('subscribedEmails') || '[]');
                if (subscribedEmails.includes(email)) {
                    showSuccessMessage('You are already subscribed to our newsletter!');
                } else {
                    subscribedEmails.push(email);
                    localStorage.setItem('subscribedEmails', JSON.stringify(subscribedEmails));
                    showSuccessMessage('Thanks for subscribing to our newsletter!');
                }
            } catch (e) {
                showSuccessMessage('Thanks for subscribing to our newsletter!');
            }
            emailInput.value = '';
        }
    });
}

// Main initialization
document.addEventListener("DOMContentLoaded", () => {
    // Initialize health tips and daily challenge
    displayDailyTips();
    updateDailyChallenge();
    
    // Initialize auto-rotating slogans
    rotateSlogans();

    // Initialize mobile menu
    initializeMobileMenu();

    // Scroll animations for feature cards
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .testimonial-card, .featured-card').forEach(el => observer.observe(el));

    // Newsletter form handler
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        handleNewsletterForm(newsletterForm);
    }

    // PWA: Register Service Worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(registration => {
                    console.log('Service Worker registered successfully:', registration);
                })
                .catch(error => {
                    console.error('Service Worker registration failed:', error);
                });
        });
    }
});

// Add CSS for stable tip highlighting - no disappearing
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    /* FIXED: Stable tip cards that don't disappear */
    .tip-card.stable-tip {
        opacity: 1 !important;
        transform: translateY(0) !important;
        transition: all 0.3s ease;
        border: 2px solid transparent;
    }
    
    /* Gentle highlight instead of hiding/showing */
    .tip-card.highlight {
        border-color: #4CAF50;
        box-shadow: 0 8px 25px rgba(76, 175, 80, 0.2);
        transform: translateY(-2px);
    }
    
    .challenge-card.completed {
        animation: challengeComplete 2s ease-in-out;
        background: linear-gradient(135deg, #e8f5e8, #d4edda);
        border: 2px solid #4CAF50;
    }

    @keyframes challengeComplete {
        0% {
            transform: scale(1);
            background: rgba(240, 248, 245, 0.9);
        }
        25% {
            transform: scale(1.05);
            background: linear-gradient(135deg, #d4edda, #c3e6cb);
        }
        50% {
            transform: scale(1.02);
            background: linear-gradient(135deg, #e8f5e8, #d4edda);
        }
        75% {
            transform: scale(1.01);
        }
        100% {
            transform: scale(1);
            background: linear-gradient(135deg, #e8f5e8, #d4edda);
        }
    }
`;
document.head.appendChild(style);