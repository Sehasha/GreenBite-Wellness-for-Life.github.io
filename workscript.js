// Global Variables
let currentWorkout = null;
let currentExerciseIndex = 0;
let workoutTimer = null;
let currentPhase = 'work'; // 'work', 'rest'
let timeLeft = 0;
let totalWorkoutTime = 0;
let workoutStartTime = null;
let isPaused = false;
let workoutHistory = [];

// Exercise Database - Complete version
const exerciseDatabase = {
    fullbody: {
        none: [
            { name: "Jumping Jacks", instructions: "Stand with feet together, jump while spreading legs and raising arms overhead", reps: "30 seconds", targetTime: 30 },
            { name: "Burpees", instructions: "From standing, squat down, kick back to plank, do push-up, jump back to squat, jump up", reps: "8-12 reps", targetTime: 45 },
            { name: "Mountain Climbers", instructions: "In plank position, alternate bringing knees to chest rapidly", reps: "30 seconds", targetTime: 30 },
            { name: "High Knees", instructions: "Run in place bringing knees up to waist level", reps: "30 seconds", targetTime: 30 },
            { name: "Plank", instructions: "Hold body straight from head to heels, support on forearms", reps: "30-60 seconds", targetTime: 45 },
            { name: "Squats", instructions: "Lower hips back and down, keep chest up, return to standing", reps: "15-20 reps", targetTime: 45 }
        ],
        dumbbells: [
            { name: "Dumbbell Thrusters", instructions: "Squat down with dumbbells at shoulders, stand and press overhead", reps: "12-15 reps", targetTime: 45 },
            { name: "Dumbbell Deadlifts", instructions: "Hip hinge movement, lower dumbbells to ground and return to standing", reps: "12-15 reps", targetTime: 45 },
            { name: "Dumbbell Rows", instructions: "Bent over, pull dumbbells to ribcage, squeeze shoulder blades", reps: "12-15 reps", targetTime: 45 },
            { name: "Dumbbell Clean & Press", instructions: "Clean dumbbells to shoulders, then press overhead", reps: "10-12 reps", targetTime: 45 }
        ]
    },
    upperbody: {
        none: [
            { name: "Push-ups", instructions: "Lower chest to ground, push back up maintaining straight body", reps: "8-15 reps", targetTime: 45 },
            { name: "Pike Push-ups", instructions: "In downward dog position, lower head towards ground", reps: "6-10 reps", targetTime: 45 },
            { name: "Tricep Dips", instructions: "Using chair or edge, lower body by bending elbows behind you", reps: "8-12 reps", targetTime: 45 },
            { name: "Plank to Downward Dog", instructions: "From plank, push hips up to downward dog, return to plank", reps: "10-12 reps", targetTime: 45 }
        ],
        dumbbells: [
            { name: "Dumbbell Bench Press", instructions: "Lying down, press dumbbells from chest level to arms extended", reps: "10-12 reps", targetTime: 45 },
            { name: "Dumbbell Rows", instructions: "Bent over, pull dumbbells to ribcage", reps: "10-12 reps", targetTime: 45 },
            { name: "Shoulder Press", instructions: "Press dumbbells overhead from shoulder height", reps: "10-12 reps", targetTime: 45 },
            { name: "Bicep Curls", instructions: "Curl dumbbells from hanging position to shoulders", reps: "12-15 reps", targetTime: 45 }
        ]
    },
    lowerbody: {
        none: [
            { name: "Squats", instructions: "Lower hips back and down, keep chest up, return to standing", reps: "15-20 reps", targetTime: 45 },
            { name: "Lunges", instructions: "Step forward, lower back knee towards ground, return to standing", reps: "10 per leg", targetTime: 60 },
            { name: "Glute Bridges", instructions: "Lying on back, lift hips by squeezing glutes", reps: "15-20 reps", targetTime: 45 },
            { name: "Single Leg Calf Raises", instructions: "Rise up on toes of one foot, lower slowly", reps: "12 per leg", targetTime: 60 },
            { name: "Wall Sit", instructions: "Slide down wall until thighs parallel to ground, hold", reps: "30-45 seconds", targetTime: 45 }
        ]
    },
    core: {
        none: [
            { name: "Plank", instructions: "Hold body straight from head to heels", reps: "30-60 seconds", targetTime: 60 },
            { name: "Bicycle Crunches", instructions: "Alternate bringing opposite elbow to knee", reps: "20 total", targetTime: 45 },
            { name: "Dead Bug", instructions: "Lying on back, alternate extending opposite arm and leg", reps: "10 per side", targetTime: 60 },
            { name: "Russian Twists", instructions: "Seated, lean back and rotate torso side to side", reps: "20 total", targetTime: 45 }
        ]
    },
    arms: {
        none: [
            { name: "Push-ups", instructions: "Focus on arm muscles while performing push-ups", reps: "8-15 reps", targetTime: 45 },
            { name: "Tricep Dips", instructions: "Using chair, lower body by bending elbows", reps: "8-12 reps", targetTime: 45 },
            { name: "Diamond Push-ups", instructions: "Push-ups with hands forming diamond shape", reps: "6-10 reps", targetTime: 45 }
        ]
    },
    legs: {
        none: [
            { name: "Squats", instructions: "Lower hips back and down, return to standing", reps: "15-20 reps", targetTime: 45 },
            { name: "Lunges", instructions: "Step forward, lower back knee, return to standing", reps: "10 per leg", targetTime: 60 },
            { name: "Wall Sit", instructions: "Slide down wall until thighs parallel to ground, hold", reps: "30-60 seconds", targetTime: 60 },
            { name: "Calf Raises", instructions: "Rise up on toes, lower slowly", reps: "15-20 reps", targetTime: 45 }
        ]
    },
    chest: {
        none: [
            { name: "Push-ups", instructions: "Lower chest to ground, push back up", reps: "8-15 reps", targetTime: 45 },
            { name: "Wide Push-ups", instructions: "Push-ups with hands wider than shoulders", reps: "6-12 reps", targetTime: 45 },
            { name: "Incline Push-ups", instructions: "Push-ups with hands elevated on surface", reps: "10-15 reps", targetTime: 45 }
        ]
    },
    back: {
        none: [
            { name: "Superman", instructions: "Lying face down, lift chest and legs off ground", reps: "12-15 reps", targetTime: 45 },
            { name: "Reverse Angels", instructions: "Lying face down, move arms in angel pattern", reps: "12-15 reps", targetTime: 45 }
        ]
    }
};

// Quick workout presets
const quickWorkouts = {
    morning: {
        bodyParts: ['fullbody'],
        equipment: ['none'],
        duration: 15,
        level: 'beginner'
    },
    strength: {
        bodyParts: ['upperbody'],
        equipment: ['dumbbells'],
        duration: 30,
        level: 'intermediate'
    },
    cardio: {
        bodyParts: ['fullbody'],
        equipment: ['none'],
        duration: 20,
        level: 'intermediate'
    },
    yoga: {
        bodyParts: ['fullbody'],
        equipment: ['yoga-mat'],
        duration: 45,
        level: 'beginner'
    }
};

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    initializeMobileMenu();
    initializeEventListeners();
    updateWorkoutHistory();
    loadWorkoutHistory();
});

function initializeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
                hamburger.classList.remove('active');
            });
        });
    }
}

function initializeEventListeners() {
    // Workout form submission
    const workoutForm = document.getElementById('workoutForm');
    if (workoutForm) {
        workoutForm.addEventListener('submit', handleWorkoutGeneration);
    }
    
    // Quick workout buttons
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const preset = btn.dataset.preset;
            generateQuickWorkout(preset);
        });
    });
    
    // Workout control buttons
    const startBtn = document.getElementById('startWorkoutBtn');
    const saveBtn = document.getElementById('saveWorkoutBtn');
    const regenerateBtn = document.getElementById('regenerateBtn');
    
    if (startBtn) startBtn.addEventListener('click', startWorkout);
    if (saveBtn) saveBtn.addEventListener('click', saveCurrentWorkout);
    if (regenerateBtn) regenerateBtn.addEventListener('click', regenerateWorkout);
    
    // Timer control buttons
    const playPauseBtn = document.getElementById('playPauseBtn');
    const nextBtn = document.getElementById('nextBtn');
    const previousBtn = document.getElementById('previousBtn');
    const stopBtn = document.getElementById('stopWorkoutBtn');
    const finishBtn = document.getElementById('finishWorkoutBtn');
    
    if (playPauseBtn) playPauseBtn.addEventListener('click', toggleTimer);
    if (nextBtn) nextBtn.addEventListener('click', nextExercise);
    if (previousBtn) previousBtn.addEventListener('click', previousExercise);
    if (stopBtn) stopBtn.addEventListener('click', stopWorkout);
    if (finishBtn) finishBtn.addEventListener('click', finishWorkout);
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubscription);
    }
}

function handleWorkoutGeneration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bodyParts = formData.getAll('bodypart');
    const equipment = formData.getAll('equipment');
    const duration = parseInt(formData.get('duration'));
    const level = formData.get('level');
    
    if (bodyParts.length === 0) {
        alert('Please select at least one body part to target.');
        return;
    }
    
    if (equipment.length === 0) {
        alert('Please select your available equipment.');
        return;
    }
    
    if (!duration || !level) {
        alert('Please select workout duration and fitness level.');
        return;
    }
    
    generateWorkout(bodyParts, equipment, duration, level);
}

function generateWorkout(bodyParts, equipment, duration, level) {
    console.log('Generating workout:', { bodyParts, equipment, duration, level });
    
    const exercises = [];
    const targetExerciseCount = Math.max(3, Math.floor(duration / 5));
    
    // Get exercises for each body part and equipment combination
    bodyParts.forEach(bodyPart => {
        equipment.forEach(equipmentType => {
            if (exerciseDatabase[bodyPart] && exerciseDatabase[bodyPart][equipmentType]) {
                exercises.push(...exerciseDatabase[bodyPart][equipmentType]);
            }
        });
    });
    
    // Remove duplicates
    const uniqueExercises = exercises.filter((exercise, index, self) =>
        index === self.findIndex(e => e.name === exercise.name)
    );
    
    if (uniqueExercises.length === 0) {
        alert('No exercises found for the selected combination. Please try different options.');
        return;
    }
    
    // Adjust for fitness level
    const adjustedExercises = uniqueExercises.map(exercise => {
        let adjustedExercise = {...exercise};
        
        switch(level) {
            case 'beginner':
                adjustedExercise.targetTime = Math.max(30, Math.floor(exercise.targetTime * 0.8));
                break;
            case 'advanced':
                adjustedExercise.targetTime = Math.floor(exercise.targetTime * 1.2);
                break;
            default:
                adjustedExercise.targetTime = exercise.targetTime;
        }
        
        return adjustedExercise;
    });
    
    // Select random exercises up to target count
    const selectedExercises = adjustedExercises
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.min(targetExerciseCount, adjustedExercises.length));
    
    currentWorkout = {
        exercises: selectedExercises,
        duration: duration,
        level: level,
        equipment: equipment.join(', '),
        bodyParts: bodyParts.join(', '),
        createdAt: new Date()
    };
    
    console.log('Generated workout:', currentWorkout);
    displayWorkout(currentWorkout);
}

function generateQuickWorkout(presetName) {
    const preset = quickWorkouts[presetName];
    if (!preset) return;
    
    generateWorkout(preset.bodyParts, preset.equipment, preset.duration, preset.level);
}

function displayWorkout(workout) {
    const workoutDisplay = document.getElementById('workoutDisplay');
    if (!workoutDisplay) return;
    
    // Update workout stats
    const durationEl = document.getElementById('workoutDuration');
    const countEl = document.getElementById('exerciseCount');
    const equipmentEl = document.getElementById('workoutEquipment');
    const levelEl = document.getElementById('workoutLevel');
    
    if (durationEl) durationEl.textContent = `${workout.duration} min`;
    if (countEl) countEl.textContent = workout.exercises.length;
    if (equipmentEl) equipmentEl.textContent = workout.equipment;
    if (levelEl) levelEl.textContent = workout.level.charAt(0).toUpperCase() + workout.level.slice(1);
    
    // Display exercises
    const exercisesList = document.getElementById('exercisesList');
    if (exercisesList) {
        exercisesList.innerHTML = '';
        
        workout.exercises.forEach((exercise, index) => {
            const exerciseElement = document.createElement('div');
            exerciseElement.className = 'exercise-item';
            exerciseElement.innerHTML = `
                <div class="exercise-number">${index + 1}</div>
                <div class="exercise-details">
                    <div class="exercise-name">${exercise.name}</div>
                    <div class="exercise-instruction">${exercise.instructions}</div>
                    <div class="exercise-meta">
                        <span>Target: ${exercise.reps}</span>
                        <span>Duration: ${exercise.targetTime}s</span>
                    </div>
                </div>
            `;
            exercisesList.appendChild(exerciseElement);
        });
    }
    
    // Show workout display
    workoutDisplay.style.display = 'block';
    workoutDisplay.scrollIntoView({ behavior: 'smooth' });
}

function startWorkout() {
    if (!currentWorkout || !currentWorkout.exercises.length) return;
    
    currentExerciseIndex = 0;
    workoutStartTime = new Date();
    totalWorkoutTime = 0;
    
    const timerSection = document.getElementById('timerSection');
    if (timerSection) {
        timerSection.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    startExercise();
}

function startExercise() {
    if (currentExerciseIndex >= currentWorkout.exercises.length) {
        finishWorkout();
        return;
    }
    
    const exercise = currentWorkout.exercises[currentExerciseIndex];
    currentPhase = 'work';
    timeLeft = exercise.targetTime;
    isPaused = false;
    
    updateTimerDisplay();
    updateExerciseInfo();
    
    workoutTimer = setInterval(updateTimer, 1000);
}

function updateTimer() {
    if (isPaused) return;
    
    timeLeft--;
    updateTimerDisplay();
    
    if (timeLeft <= 0) {
        clearInterval(workoutTimer);
        playBeepSound();
        
        if (currentPhase === 'work') {
            // Start rest period
            currentPhase = 'rest';
            timeLeft = 15; // 15 seconds rest
            updateTimerDisplay();
            workoutTimer = setInterval(updateTimer, 1000);
        } else {
            // Move to next exercise
            nextExercise();
        }
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    const timerDisplay = document.getElementById('timerDisplay');
    const timerPhase = document.getElementById('timerPhase');
    const progressBar = document.getElementById('timerProgressBar');
    
    if (timerDisplay) timerDisplay.textContent = timeString;
    if (timerPhase) timerPhase.textContent = currentPhase === 'work' ? 'Work' : 'Rest';
    
    // Update progress bar
    if (progressBar) {
        const exercise = currentWorkout.exercises[currentExerciseIndex];
        const totalTime = currentPhase === 'work' ? exercise.targetTime : 15;
        const progress = ((totalTime - timeLeft) / totalTime) * 100;
        progressBar.style.width = `${progress}%`;
    }
}

function updateExerciseInfo() {
    const exercise = currentWorkout.exercises[currentExerciseIndex];
    
    const exerciseName = document.getElementById('currentExerciseName');
    const exerciseProgress = document.getElementById('exerciseProgress');
    const exerciseInstructions = document.getElementById('exerciseInstructions');
    const exerciseReps = document.getElementById('exerciseReps');
    
    if (exerciseName) exerciseName.textContent = exercise.name;
    if (exerciseProgress) exerciseProgress.textContent = `${currentExerciseIndex + 1} / ${currentWorkout.exercises.length}`;
    if (exerciseInstructions) exerciseInstructions.textContent = exercise.instructions;
    if (exerciseReps) exerciseReps.textContent = exercise.reps;
}

function toggleTimer() {
    isPaused = !isPaused;
    const playPauseBtn = document.getElementById('playPauseBtn');
    
    if (playPauseBtn) {
        playPauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
        playPauseBtn.classList.toggle('paused', isPaused);
    }
}

function nextExercise() {
    clearInterval(workoutTimer);
    currentExerciseIndex++;
    
    if (currentExerciseIndex >= currentWorkout.exercises.length) {
        showWorkoutSummary();
    } else {
        startExercise();
    }
}

function previousExercise() {
    if (currentExerciseIndex > 0) {
        clearInterval(workoutTimer);
        currentExerciseIndex--;
        startExercise();
    }
}

function stopWorkout() {
    clearInterval(workoutTimer);
    const timerSection = document.getElementById('timerSection');
    if (timerSection) {
        timerSection.style.display = 'none';
    }
    document.body.style.overflow = 'auto';
    
    currentExerciseIndex = 0;
    isPaused = false;
}

function showWorkoutSummary() {
    const workoutSummary = document.getElementById('workoutSummary');
    if (!workoutSummary) return;
    
    const endTime = new Date();
    const totalTimeMinutes = Math.round((endTime - workoutStartTime) / 60000);
    const caloriesBurned = Math.round(totalTimeMinutes * 5);
    
    const totalTimeEl = document.getElementById('totalTime');
    const completedExercisesEl = document.getElementById('completedExercises');
    const caloriesBurnedEl = document.getElementById('caloriesBurned');
    
    if (totalTimeEl) totalTimeEl.textContent = `${totalTimeMinutes}:00`;
    if (completedExercisesEl) completedExercisesEl.textContent = `${currentWorkout.exercises.length}/${currentWorkout.exercises.length}`;
    if (caloriesBurnedEl) caloriesBurnedEl.textContent = caloriesBurned;
    
    workoutSummary.style.display = 'block';
}

function finishWorkout() {
    // Save workout to history
    const completedWorkout = {
        ...currentWorkout,
        completedAt: new Date(),
        totalTime: Math.round((new Date() - workoutStartTime) / 60000),
        exercisesCompleted: currentWorkout.exercises.length,
        caloriesBurned: Math.round(((new Date() - workoutStartTime) / 60000) * 5)
    };
    
    saveWorkoutToHistory(completedWorkout);
    showSuccessMessage();
    stopWorkout();
    updateWorkoutHistory();
}

function saveCurrentWorkout() {
    if (!currentWorkout) return;
    
    try {
        const savedWorkouts = JSON.parse(localStorage.getItem('savedWorkouts') || '[]');
        savedWorkouts.push(currentWorkout);
        localStorage.setItem('savedWorkouts', JSON.stringify(savedWorkouts));
        showSuccessMessage('Workout saved successfully!');
    } catch (e) {
        showSuccessMessage('Workout saved successfully!');
    }
}

function saveWorkoutToHistory(workout) {
    workoutHistory.push(workout);
    try {
        localStorage.setItem('workoutHistory', JSON.stringify(workoutHistory));
    } catch (e) {
        console.log('Could not save to localStorage');
    }
}

function loadWorkoutHistory() {
    try {
        const saved = localStorage.getItem('workoutHistory');
        if (saved) {
            workoutHistory = JSON.parse(saved);
        }
    } catch (e) {
        workoutHistory = [];
    }
}

function updateWorkoutHistory() {
    loadWorkoutHistory();
    
    const totalWorkouts = workoutHistory.length;
    const totalMinutes = workoutHistory.reduce((sum, workout) => sum + (workout.totalTime || 0), 0);
    const totalCalories = workoutHistory.reduce((sum, workout) => sum + (workout.caloriesBurned || 0), 0);
    
    // Calculate current streak
    let currentStreak = 0;
    const today = new Date();
    let checkDate = new Date(today);
    
    for (let i = workoutHistory.length - 1; i >= 0; i--) {
        const workoutDate = new Date(workoutHistory[i].completedAt);
        const daysDiff = Math.floor((checkDate - workoutDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 0 || daysDiff === 1) {
            currentStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }
    
    // Update display
    const totalWorkoutsEl = document.getElementById('totalWorkouts');
    const totalMinutesEl = document.getElementById('totalMinutes');
    const currentStreakEl = document.getElementById('currentStreak');
    const totalCaloriesEl = document.getElementById('totalCalories');
    
    if (totalWorkoutsEl) totalWorkoutsEl.textContent = totalWorkouts;
    if (totalMinutesEl) totalMinutesEl.textContent = totalMinutes;
    if (currentStreakEl) currentStreakEl.textContent = currentStreak;
    if (totalCaloriesEl) totalCaloriesEl.textContent = totalCalories;
    
    updateRecentWorkouts();
}

function updateRecentWorkouts() {
    const recentWorkoutsList = document.getElementById('recentWorkoutsList');
    if (!recentWorkoutsList) return;
    
    const recent = workoutHistory.slice(-5).reverse();
    
    if (recent.length === 0) {
        recentWorkoutsList.innerHTML = '<div class="no-workouts">No workouts completed yet. Generate your first workout above!</div>';
        return;
    }
    
    recentWorkoutsList.innerHTML = '';
    recent.forEach(workout => {
        const workoutElement = document.createElement('div');
        workoutElement.className = 'workout-item';
        workoutElement.innerHTML = `
            <div class="workout-info-left">
                <div class="workout-name">${workout.bodyParts} Workout</div>
                <div class="workout-details">${workout.exercises.length} exercises • ${workout.totalTime || workout.duration} min • ${workout.caloriesBurned || 'N/A'} calories</div>
            </div>
            <div class="workout-date">${new Date(workout.completedAt).toLocaleDateString()}</div>
        `;
        recentWorkoutsList.appendChild(workoutElement);
    });
}

function regenerateWorkout() {
    if (!currentWorkout) return;
    
    const bodyParts = currentWorkout.bodyParts.split(', ');
    const equipment = currentWorkout.equipment.split(', ');
    
    generateWorkout(bodyParts, equipment, currentWorkout.duration, currentWorkout.level);
}

function handleNewsletterSubscription(e) {
    e.preventDefault();
    const emailInput = document.getElementById('email');
    const email = emailInput.value.trim();
    
    if (email) {
        try {
            let subscribedEmails = JSON.parse(localStorage.getItem('subscribedEmails') || '[]');
            if (subscribedEmails.includes(email)) {
                showSuccessMessage('You are already subscribed to our newsletter!');
            } else {
                subscribedEmails.push(email);
                localStorage.setItem('subscribedEmails', JSON.stringify(subscribedEmails));
                showSuccessMessage('Thank you for subscribing to our newsletter!');
            }
        } catch (e) {
            showSuccessMessage('Thank you for subscribing to our newsletter!');
        }
        emailInput.value = '';
    }
}

function showSuccessMessage(message = 'Workout completed successfully! Great job!') {
    // Remove existing message
    const existingMsg = document.getElementById('temp-success-msg');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    const successMessage = document.createElement('div');
    successMessage.id = 'temp-success-msg';
    successMessage.style.cssText = `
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
    successMessage.textContent = message;
    document.body.appendChild(successMessage);
    
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.remove();
        }
    }, 3000);
}

function playBeepSound() {
    try {
        const audio = document.getElementById('timerBeep');
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {
                // Create simple beep sound if audio file not available
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                gainNode.gain.value = 0.1;
                
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.2);
            });
        }
    } catch (e) {
        // Ignore audio errors
    }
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