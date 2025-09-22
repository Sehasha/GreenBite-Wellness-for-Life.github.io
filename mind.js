// Global Variables
let breathingTimer = null;
let breathingInterval = null;
let breathingActive = false;
let breathingPaused = false;
let breathingSession = {
    startTime: null,
    breathCount: 0,
    pattern: '4-4-4'
};

let meditationTimer = null;
let meditationActive = false;
let meditationTimeLeft = 300; // 5 minutes default

let pomodoroTimer = null;
let pomodoroActive = false;
let pomodoroTimeLeft = 1500; // 25 minutes default
let pomodoroSession = 1;
let pomodoroCycles = 0;
let pomodoroPhase = 'focus'; // focus, shortBreak, longBreak

let audioElements = {};
let masterVolumeValue = 70;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeBreathing();
    initializeTimers();
    initializeSounds();
    initializeProgress();
    initializeNewsletter();
});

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

// Breathing Exercise Functions
function initializeBreathing() {
    const patternButtons = document.querySelectorAll('.pattern-btn');
    const breathingCircle = document.getElementById('breathingCircle');
    const startBreathingBtn = document.getElementById('startBreathingBtn');
    const pauseBreathingBtn = document.getElementById('pauseBreathingBtn');
    const stopBreathingBtn = document.getElementById('stopBreathingBtn');
    
    // Pattern selection
    patternButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            patternButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            breathingSession.pattern = btn.dataset.pattern;
        });
    });

    // Breathing circle click
    if (breathingCircle) {
        breathingCircle.addEventListener('click', () => {
            if (!breathingActive) {
                startBreathingSession();
            }
        });
    }

    // Control buttons
    if (startBreathingBtn) startBreathingBtn.addEventListener('click', startBreathingSession);
    if (pauseBreathingBtn) pauseBreathingBtn.addEventListener('click', pauseBreathingSession);
    if (stopBreathingBtn) stopBreathingBtn.addEventListener('click', stopBreathingSession);
}

function startBreathingSession() {
    if (breathingPaused) {
        resumeBreathingSession();
        return;
    }

    breathingActive = true;
    breathingSession.startTime = Date.now();
    breathingSession.breathCount = 0;
    
    const startBtn = document.getElementById('startBreathingBtn');
    const pauseBtn = document.getElementById('pauseBreathingBtn');
    const stopBtn = document.getElementById('stopBreathingBtn');
    
    if (startBtn) startBtn.style.display = 'none';
    if (pauseBtn) pauseBtn.style.display = 'inline-block';
    if (stopBtn) stopBtn.style.display = 'inline-block';
    
    playChime('start');
    startBreathingCycle();
    startSessionTimer();
}

function pauseBreathingSession() {
    if (breathingPaused) {
        resumeBreathingSession();
    } else {
        breathingPaused = true;
        clearTimeout(breathingTimer);
        clearInterval(breathingInterval);
        
        const breathingText = document.getElementById('breathingText');
        const breathingCircle = document.getElementById('breathingCircle');
        const pauseBtn = document.getElementById('pauseBreathingBtn');
        
        if (breathingText) breathingText.textContent = 'Paused';
        if (breathingCircle) breathingCircle.className = 'breathing-circle';
        if (pauseBtn) pauseBtn.textContent = 'Resume';
    }
}

function resumeBreathingSession() {
    breathingPaused = false;
    const pauseBtn = document.getElementById('pauseBreathingBtn');
    if (pauseBtn) pauseBtn.textContent = 'Pause';
    startBreathingCycle();
}

function stopBreathingSession() {
    breathingActive = false;
    breathingPaused = false;
    clearTimeout(breathingTimer);
    clearInterval(breathingInterval);
    
    const breathingText = document.getElementById('breathingText');
    const breathingCircle = document.getElementById('breathingCircle');
    const startBtn = document.getElementById('startBreathingBtn');
    const pauseBtn = document.getElementById('pauseBreathingBtn');
    const stopBtn = document.getElementById('stopBreathingBtn');
    
    if (breathingText) breathingText.textContent = 'Click to Start';
    if (breathingCircle) breathingCircle.className = 'breathing-circle';
    
    if (startBtn) startBtn.style.display = 'inline-block';
    if (pauseBtn) pauseBtn.style.display = 'none';
    if (stopBtn) stopBtn.style.display = 'none';
    if (pauseBtn) pauseBtn.textContent = 'Pause';
    
    // Save session data
    if (breathingSession.startTime) {
        const sessionDuration = Math.floor((Date.now() - breathingSession.startTime) / 1000 / 60);
        saveBreathingSession(sessionDuration, breathingSession.breathCount);
        playChime('end');
        showSuccessMessage();
    }
}

function startBreathingCycle() {
    if (!breathingActive || breathingPaused) return;
    
    const patterns = {
        '4-4-4': [4000, 4000, 4000], // inhale, hold, exhale
        '4-7-8': [4000, 7000, 8000],
        'box': [4000, 4000, 4000, 4000] // inhale, hold, exhale, hold
    };
    
    const currentPattern = patterns[breathingSession.pattern];
    let phaseIndex = 0;
    
    function nextPhase() {
        if (!breathingActive || breathingPaused) return;
        
        const breathingText = document.getElementById('breathingText');
        const breathingCircle = document.getElementById('breathingCircle');
        
        if (phaseIndex === 0) {
            // Inhale
            if (breathingText) breathingText.textContent = 'Inhale';
            if (breathingCircle) breathingCircle.className = 'breathing-circle inhale';
        } else if (phaseIndex === 1 && breathingSession.pattern === 'box') {
            // Hold (after inhale in box breathing)
            if (breathingText) breathingText.textContent = 'Hold';
            if (breathingCircle) breathingCircle.className = 'breathing-circle hold';
        } else if ((phaseIndex === 1 && breathingSession.pattern !== 'box') || (phaseIndex === 2 && breathingSession.pattern === 'box')) {
            // Hold or Exhale
            if (breathingSession.pattern === '4-7-8' && phaseIndex === 1) {
                if (breathingText) breathingText.textContent = 'Hold';
                if (breathingCircle) breathingCircle.className = 'breathing-circle hold';
            } else {
                if (breathingText) breathingText.textContent = 'Exhale';
                if (breathingCircle) breathingCircle.className = 'breathing-circle exhale';
            }
        } else if (phaseIndex === 2 && breathingSession.pattern !== 'box') {
            // Exhale
            if (breathingText) breathingText.textContent = 'Exhale';
            if (breathingCircle) breathingCircle.className = 'breathing-circle exhale';
        } else if (phaseIndex === 3 && breathingSession.pattern === 'box') {
            // Hold (after exhale in box breathing)
            if (breathingText) breathingText.textContent = 'Hold';
            if (breathingCircle) breathingCircle.className = 'breathing-circle hold';
        }
        
        breathingTimer = setTimeout(() => {
            phaseIndex++;
            if (phaseIndex >= currentPattern.length) {
                phaseIndex = 0;
                breathingSession.breathCount++;
                const breathCount = document.getElementById('breathCount');
                if (breathCount) breathCount.textContent = breathingSession.breathCount;
            }
            nextPhase();
        }, currentPattern[phaseIndex]);
    }
    
    nextPhase();
}

function startSessionTimer() {
    const startTime = breathingSession.startTime;
    
    breathingInterval = setInterval(() => {
        if (!breathingActive || breathingPaused) return;
        
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        const sessionTime = document.getElementById('sessionTime');
        if (sessionTime) sessionTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

// Timer Functions
function initializeTimers() {
    // Meditation Timer
    const meditationPresets = document.querySelectorAll('.meditation-timer .preset-btn');
    const startMeditationBtn = document.getElementById('startMeditationBtn');
    const pauseMeditationBtn = document.getElementById('pauseMeditationBtn');
    const resetMeditationBtn = document.getElementById('resetMeditationBtn');
    
    meditationPresets.forEach(btn => {
        btn.addEventListener('click', () => {
            meditationPresets.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            meditationTimeLeft = parseInt(btn.dataset.time);
            updateTimerDisplay('meditation');
        });
    });
    
    if (startMeditationBtn) startMeditationBtn.addEventListener('click', () => startTimer('meditation'));
    if (pauseMeditationBtn) pauseMeditationBtn.addEventListener('click', () => pauseTimer('meditation'));
    if (resetMeditationBtn) resetMeditationBtn.addEventListener('click', () => resetTimer('meditation'));
    
    // Pomodoro Timer
    const startPomodoroBtn = document.getElementById('startPomodoroBtn');
    const pausePomodoroBtn = document.getElementById('pausePomodoroBtn');
    const resetPomodoroBtn = document.getElementById('resetPomodoroBtn');
    
    if (startPomodoroBtn) startPomodoroBtn.addEventListener('click', () => startTimer('pomodoro'));
    if (pausePomodoroBtn) pausePomodoroBtn.addEventListener('click', () => pauseTimer('pomodoro'));
    if (resetPomodoroBtn) resetPomodoroBtn.addEventListener('click', () => resetTimer('pomodoro'));
    
    // Initialize displays
    updateTimerDisplay('meditation');
    updateTimerDisplay('pomodoro');
}

function startTimer(type) {
    if (type === 'meditation') {
        if (meditationActive) return;
        meditationActive = true;
        
        const startBtn = document.getElementById('startMeditationBtn');
        const pauseBtn = document.getElementById('pauseMeditationBtn');
        if (startBtn) startBtn.style.display = 'none';
        if (pauseBtn) pauseBtn.style.display = 'inline-block';
        
        meditationTimer = setInterval(() => {
            meditationTimeLeft--;
            updateTimerDisplay('meditation');
            
            if (meditationTimeLeft <= 0) {
                finishTimer('meditation');
            }
        }, 1000);
        
        playChime('start');
        
    } else if (type === 'pomodoro') {
        if (pomodoroActive) return;
        pomodoroActive = true;
        
        const startBtn = document.getElementById('startPomodoroBtn');
        const pauseBtn = document.getElementById('pausePomodoroBtn');
        if (startBtn) startBtn.style.display = 'none';
        if (pauseBtn) pauseBtn.style.display = 'inline-block';
        
        pomodoroTimer = setInterval(() => {
            pomodoroTimeLeft--;
            updateTimerDisplay('pomodoro');
            
            if (pomodoroTimeLeft <= 0) {
                nextPomodoroPhase();
            }
        }, 1000);
        
        playChime('start');
    }
}

function pauseTimer(type) {
    if (type === 'meditation') {
        meditationActive = false;
        clearInterval(meditationTimer);
        
        const startBtn = document.getElementById('startMeditationBtn');
        const pauseBtn = document.getElementById('pauseMeditationBtn');
        if (startBtn) startBtn.style.display = 'inline-block';
        if (pauseBtn) pauseBtn.style.display = 'none';
        
    } else if (type === 'pomodoro') {
        pomodoroActive = false;
        clearInterval(pomodoroTimer);
        
        const startBtn = document.getElementById('startPomodoroBtn');
        const pauseBtn = document.getElementById('pausePomodoroBtn');
        if (startBtn) startBtn.style.display = 'inline-block';
        if (pauseBtn) pauseBtn.style.display = 'none';
    }
}

function resetTimer(type) {
    if (type === 'meditation') {
        meditationActive = false;
        clearInterval(meditationTimer);
        meditationTimeLeft = 300; // Reset to 5 minutes
        
        const startBtn = document.getElementById('startMeditationBtn');
        const pauseBtn = document.getElementById('pauseMeditationBtn');
        if (startBtn) startBtn.style.display = 'inline-block';
        if (pauseBtn) pauseBtn.style.display = 'none';
        
        // Reset active preset
        document.querySelectorAll('.meditation-timer .preset-btn').forEach((btn, index) => {
            btn.classList.toggle('active', index === 0);
        });
        
    } else if (type === 'pomodoro') {
        pomodoroActive = false;
        clearInterval(pomodoroTimer);
        pomodoroTimeLeft = 1500; // Reset to 25 minutes
        pomodoroSession = 1;
        pomodoroPhase = 'focus';
        
        const startBtn = document.getElementById('startPomodoroBtn');
        const pauseBtn = document.getElementById('pausePomodoroBtn');
        if (startBtn) startBtn.style.display = 'inline-block';
        if (pauseBtn) pauseBtn.style.display = 'none';
        
        const sessionEl = document.getElementById('pomodoroSession');
        const phaseEl = document.getElementById('pomodoroPhase');
        if (sessionEl) sessionEl.textContent = pomodoroSession;
        if (phaseEl) phaseEl.textContent = 'Focus';
    }
    
    updateTimerDisplay(type);
}

function updateTimerDisplay(type) {
    if (type === 'meditation') {
        const display = document.getElementById('meditationTime');
        if (display) {
            const minutes = Math.floor(meditationTimeLeft / 60);
            const seconds = meditationTimeLeft % 60;
            display.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    } else if (type === 'pomodoro') {
        const display = document.getElementById('pomodoroTime');
        if (display) {
            const minutes = Math.floor(pomodoroTimeLeft / 60);
            const seconds = pomodoroTimeLeft % 60;
            display.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    }
}

function finishTimer(type) {
    if (type === 'meditation') {
        meditationActive = false;
        clearInterval(meditationTimer);
        
        const startBtn = document.getElementById('startMeditationBtn');
        const pauseBtn = document.getElementById('pauseMeditationBtn');
        if (startBtn) startBtn.style.display = 'inline-block';
        if (pauseBtn) pauseBtn.style.display = 'none';
        
        // Save meditation session
        const duration = 300 - meditationTimeLeft;
        saveMeditationSession(Math.floor(duration / 60));
        
        playChime('end');
        showSuccessMessage();
        
        // Reset timer
        meditationTimeLeft = 300;
        updateTimerDisplay('meditation');
    }
}

function nextPomodoroPhase() {
    playChime('end');
    
    if (pomodoroPhase === 'focus') {
        pomodoroSession++;
        if (pomodoroSession > 4) {
            // Long break after 4 sessions
            pomodoroPhase = 'longBreak';
            pomodoroTimeLeft = 1800; // 30 minutes
            pomodoroCycles++;
            pomodoroSession = 1;
        } else {
            // Short break
            pomodoroPhase = 'shortBreak';
            pomodoroTimeLeft = 300; // 5 minutes
        }
    } else {
        // Back to focus
        pomodoroPhase = 'focus';
        pomodoroTimeLeft = 1500; // 25 minutes
    }
    
    const sessionEl = document.getElementById('pomodoroSession');
    const phaseEl = document.getElementById('pomodoroPhase');
    const cyclesEl = document.getElementById('pomodoroCycles');
    
    if (sessionEl) sessionEl.textContent = pomodoroSession;
    if (cyclesEl) cyclesEl.textContent = pomodoroCycles;
    
    if (phaseEl) {
        if (pomodoroPhase === 'focus') phaseEl.textContent = 'Focus';
        else if (pomodoroPhase === 'shortBreak') phaseEl.textContent = 'Short Break';
        else if (pomodoroPhase === 'longBreak') phaseEl.textContent = 'Long Break';
    }
    
    updateTimerDisplay('pomodoro');
    
    // Auto-start next phase after 3 seconds
    setTimeout(() => {
        if (!pomodoroActive) startTimer('pomodoro');
    }, 3000);
}

// Sound Functions
function initializeSounds() {
    const soundCards = document.querySelectorAll('.sound-card');
    const masterVolumeSlider = document.getElementById('masterVolume');
    const stopAllBtn = document.getElementById('stopAllSounds');
    
    // Initialize audio elements
    const soundTypes = ['rain', 'ocean', 'forest', 'white-noise', 'tibetan-bowls', 'fireplace'];
    
    soundTypes.forEach(sound => {
        const audio = document.getElementById(`audio-${sound}`);
        if (audio) {
            audioElements[sound] = audio;
            audio.volume = 0.5 * (masterVolumeValue / 100);
        }
    });
    
    // Sound card controls
    soundCards.forEach(card => {
        const soundType = card.dataset.sound;
        const toggleBtn = card.querySelector('.sound-toggle');
        const volumeSlider = card.querySelector('.volume-slider');
        
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                toggleSound(soundType, toggleBtn);
            });
        }
        
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                const volume = e.target.value / 100;
                if (audioElements[soundType]) {
                    audioElements[soundType].volume = volume * (masterVolumeValue / 100);
                }
            });
        }
    });
    
    // Master volume control
    if (masterVolumeSlider) {
        masterVolumeSlider.addEventListener('input', (e) => {
            masterVolumeValue = e.target.value;
            updateAllVolumes();
        });
    }
    
    // Stop all sounds
    if (stopAllBtn) {
        stopAllBtn.addEventListener('click', stopAllSounds);
    }
}

function toggleSound(soundType, button) {
    const audio = audioElements[soundType];
    
    if (!audio) {
        // Create synthetic sound if audio file doesn't exist
        createSyntheticSound(soundType, button);
        return;
    }
    
    if (audio.paused) {
        audio.play().catch(e => console.warn('Audio play failed:', e));
        button.textContent = 'Stop';
        button.classList.add('playing');
    } else {
        audio.pause();
        button.textContent = 'Play';
        button.classList.remove('playing');
    }
}

function createSyntheticSound(soundType, button) {
    // Simple Web Audio API sound generation for when audio files are missing
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        let oscillator, gainNode;
        
        if (button.classList.contains('playing')) {
            // Stop sound
            if (audioElements[`synthetic-${soundType}`]) {
                audioElements[`synthetic-${soundType}`].stop();
                delete audioElements[`synthetic-${soundType}`];
            }
            button.textContent = 'Play';
            button.classList.remove('playing');
            return;
        }
        
        // Create sound based on type
        if (soundType === 'white-noise') {
            const bufferSize = audioContext.sampleRate * 2;
            const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
            const data = buffer.getChannelData(0);
            
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            
            const source = audioContext.createBufferSource();
            source.buffer = buffer;
            source.loop = true;
            
            gainNode = audioContext.createGain();
            gainNode.gain.value = 0.1;
            
            source.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            source.start();
            audioElements[`synthetic-${soundType}`] = source;
        } else {
            // For other sounds, create simple tones
            oscillator = audioContext.createOscillator();
            gainNode = audioContext.createGain();
            
            const frequencies = {
                'rain': 200,
                'ocean': 100,
                'forest': 800,
                'tibetan-bowls': 440,
                'fireplace': 150
            };
            
            oscillator.frequency.setValueAtTime(frequencies[soundType] || 200, audioContext.currentTime);
            oscillator.type = 'sine';
            gainNode.gain.value = 0.1;
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.start();
            audioElements[`synthetic-${soundType}`] = oscillator;
        }
        
        button.textContent = 'Stop';
        button.classList.add('playing');
        
    } catch (e) {
        console.warn('Web Audio API not supported:', e);
        button.textContent = 'Not Available';
        button.disabled = true;
    }
}

function updateAllVolumes() {
    Object.keys(audioElements).forEach(soundType => {
        if (audioElements[soundType] && audioElements[soundType].volume !== undefined) {
            const card = document.querySelector(`[data-sound="${soundType}"]`);
            if (card) {
                const slider = card.querySelector('.volume-slider');
                const individualVolume = slider ? slider.value / 100 : 0.5;
                audioElements[soundType].volume = individualVolume * (masterVolumeValue / 100);
            }
        }
    });
}

function stopAllSounds() {
    Object.keys(audioElements).forEach(soundType => {
        const audio = audioElements[soundType];
        if (audio) {
            if (audio.pause) {
                audio.pause();
            } else if (audio.stop) {
                audio.stop();
                delete audioElements[soundType];
            }
        }
    });
    
    // Reset all buttons
    document.querySelectorAll('.sound-toggle').forEach(btn => {
        btn.textContent = 'Play';
        btn.classList.remove('playing');
    });
}

// Progress and Achievement Functions
function initializeProgress() {
    loadProgressData();
}

function loadProgressData() {
    try {
        const totalSessions = JSON.parse(localStorage.getItem('totalSessions') || '0');
        const totalTime = JSON.parse(localStorage.getItem('totalTime') || '0');
        const currentStreak = JSON.parse(localStorage.getItem('currentStreak') || '0');
        const breathingSessions = JSON.parse(localStorage.getItem('breathingSessions') || '0');
        
        const totalSessionsEl = document.getElementById('totalSessions');
        const totalTimeEl = document.getElementById('totalTime');
        const currentStreakEl = document.getElementById('currentStreak');
        const breathingSessionsEl = document.getElementById('breathingSessions');
        
        if (totalSessionsEl) totalSessionsEl.textContent = totalSessions;
        if (totalTimeEl) totalTimeEl.textContent = totalTime;
        if (currentStreakEl) currentStreakEl.textContent = currentStreak;
        if (breathingSessionsEl) breathingSessionsEl.textContent = breathingSessions;
        
        updateAchievements();
    } catch (e) {
        console.log('Could not load progress data');
    }
}

function saveBreathingSession(duration, breathCount) {
    try {
        const totalSessions = JSON.parse(localStorage.getItem('totalSessions') || '0') + 1;
        const totalTime = JSON.parse(localStorage.getItem('totalTime') || '0') + duration;
        const breathingSessions = JSON.parse(localStorage.getItem('breathingSessions') || '0') + 1;
        
        localStorage.setItem('totalSessions', JSON.stringify(totalSessions));
        localStorage.setItem('totalTime', JSON.stringify(totalTime));
        localStorage.setItem('breathingSessions', JSON.stringify(breathingSessions));
        
        updateStreak();
        loadProgressData();
    } catch (e) {
        console.log('Could not save breathing session');
    }
}

function saveMeditationSession(duration) {
    try {
        const totalSessions = JSON.parse(localStorage.getItem('totalSessions') || '0') + 1;
        const totalTime = JSON.parse(localStorage.getItem('totalTime') || '0') + duration;
        
        localStorage.setItem('totalSessions', JSON.stringify(totalSessions));
        localStorage.setItem('totalTime', JSON.stringify(totalTime));
        
        updateStreak();
        loadProgressData();
    } catch (e) {
        console.log('Could not save meditation session');
    }
}

function updateStreak() {
    try {
        const today = new Date().toDateString();
        const lastSession = localStorage.getItem('lastSessionDate');
        let currentStreak = JSON.parse(localStorage.getItem('currentStreak') || '0');
        
        if (lastSession !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastSession === yesterday.toDateString()) {
                currentStreak += 1;
            } else if (lastSession !== today) {
                currentStreak = 1;
            }
            
            localStorage.setItem('currentStreak', JSON.stringify(currentStreak));
            localStorage.setItem('lastSessionDate', today);
        }
    } catch (e) {
        console.log('Could not update streak');
    }
}

function updateAchievements() {
    const achievements = [];
    try {
        const totalSessions = JSON.parse(localStorage.getItem('totalSessions') || '0');
        const totalTime = JSON.parse(localStorage.getItem('totalTime') || '0');
        const currentStreak = JSON.parse(localStorage.getItem('currentStreak') || '0');
        
        if (totalSessions >= 1) achievements.push('First Session Complete!');
        if (totalSessions >= 10) achievements.push('10 Sessions Milestone');
        if (totalTime >= 60) achievements.push('1 Hour of Practice');
        if (currentStreak >= 3) achievements.push('3-Day Streak');
        if (currentStreak >= 7) achievements.push('Weekly Warrior');
    } catch (e) {
        console.log('Could not load achievements data');
    }
    
    const achievementsContainer = document.getElementById('achievements');
    if (achievementsContainer) {
        if (achievements.length > 0) {
            achievementsContainer.innerHTML = achievements
                .map(achievement => `<div class="achievement">${achievement}</div>`)
                .join('');
        } else {
            achievementsContainer.innerHTML = '<div class="achievement-placeholder">Start your first session to unlock achievements!</div>';
        }
    }
}

// Utility Functions
function playChime(type) {
    try {
        const chime = document.getElementById(`chime-${type}`);
        if (chime) {
            chime.play().catch(e => console.warn('Chime play failed:', e));
        } else {
            // Fallback: create a simple beep sound
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = type === 'start' ? 800 : 400;
            oscillator.type = 'sine';
            gainNode.gain.value = 0.1;
            
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.2);
        }
    } catch (e) {
        console.warn('Audio not available:', e);
    }
}

function showSuccessMessage() {
    // Remove existing message
    const existingMsg = document.getElementById('temp-success-msg');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    const message = document.createElement('div');
    message.id = 'temp-success-msg';
    message.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 1.2rem 2rem;
        border-radius: 10px;
        box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
        z-index: 3000;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    message.textContent = 'Session completed successfully! Well done on your mindfulness practice.';
    document.body.appendChild(message);
    
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 3000);
}

// Newsletter form handler
function initializeNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('email');
            const email = emailInput.value.trim();
            
            if (email) {
                try {
                    let subscribedEmails = JSON.parse(localStorage.getItem('subscribedEmails') || '[]');
                    if (subscribedEmails.includes(email)) {
                        showCustomMessage('You are already subscribed to our newsletter!');
                    } else {
                        subscribedEmails.push(email);
                        localStorage.setItem('subscribedEmails', JSON.stringify(subscribedEmails));
                        showCustomMessage('Thank you for subscribing to our newsletter!');
                    }
                } catch (e) {
                    showCustomMessage('Thank you for subscribing to our newsletter!');
                }
                emailInput.value = '';
            }
        });
    }
}

function showCustomMessage(text) {
    const existingMsg = document.getElementById('temp-custom-msg');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    const message = document.createElement('div');
    message.id = 'temp-custom-msg';
    message.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 1.2rem 2rem;
        border-radius: 10px;
        box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
        z-index: 3000;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    message.textContent = text;
    document.body.appendChild(message);
    
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 3000);
}

// Add CSS for animations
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
`;
document.head.appendChild(style);