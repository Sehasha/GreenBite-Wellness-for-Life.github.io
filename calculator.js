// Fixed Calculator JavaScript - Compatible with all hosting environments
// Memory-based storage fallback when localStorage unavailable

// In-memory storage fallback
let memoryStorage = {
    nutritionResults: [],
    subscribedEmails: [],
    savedResults: []
};

// Safe storage utility functions
function safeSetItem(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn('localStorage unavailable, using memory storage');
        memoryStorage[key] = value;
    }
}

function safeGetItem(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (e) {
        console.warn('localStorage unavailable, using memory storage');
        return memoryStorage[key] || null;
    }
}

// Global variables
let currentResults = null;

// DOM Elements
const form = document.getElementById('nutritionForm');
const resultsContainer = document.getElementById('resultsContainer');

// Mobile menu initialization
function initializeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking on links
        const navLinksItems = document.querySelectorAll('.nav-links a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
                hamburger.classList.remove('active');
            });
        });
    }
}

// Form validation functions
function validateAge(age) {
    if (!age) return "Age is required";
    if (age < 15 || age > 120) return "Age must be between 15 and 120 years";
    return null;
}

function validateGender(gender) {
    if (!gender) return "Gender is required";
    return null;
}

function validateHeight(height) {
    if (!height) return "Height is required";
    if (height < 100 || height > 250) return "Height must be between 100 and 250 cm";
    return null;
}

function validateWeight(weight) {
    if (!weight) return "Weight is required";
    if (weight < 30 || weight > 300) return "Weight must be between 30 and 300 kg";
    return null;
}

function validateActivity(activity) {
    if (!activity) return "Activity level is required";
    return null;
}

// Clear error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
    
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('error');
    });
}

// Display error message
function displayError(fieldName, message) {
    const errorElement = document.getElementById(`${fieldName}-error`);
    const inputElement = document.getElementById(fieldName);
    
    if (errorElement) {
        errorElement.textContent = message;
    }
    if (inputElement) {
        inputElement.classList.add('error');
    }
}

// Calculate BMR using Mifflin-St Jeor Equation
function calculateBMR(weight, height, age, gender) {
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    return Math.round(bmr);
}

// Calculate TDEE
function calculateTDEE(bmr, activityLevel) {
    return Math.round(bmr * parseFloat(activityLevel));
}

// Calculate macronutrients
function calculateMacros(tdee) {
    const carbsGrams = Math.round((tdee * 0.50) / 4);
    const proteinGrams = Math.round((tdee * 0.20) / 4);
    const fatGrams = Math.round((tdee * 0.30) / 9);
    
    return {
        carbs: {
            grams: carbsGrams,
            calories: carbsGrams * 4
        },
        protein: {
            grams: proteinGrams,
            calories: proteinGrams * 4
        },
        fat: {
            grams: fatGrams,
            calories: fatGrams * 9
        }
    };
}

// Animate progress bars
function animateProgressBar(elementId, targetWidth) {
    const element = document.getElementById(elementId);
    if (element) {
        setTimeout(() => {
            element.style.width = targetWidth + '%';
        }, 300);
    }
}

// Animate counter
function animateCounter(elementId, targetValue, suffix = '') {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let currentValue = 0;
    const increment = targetValue / 100;
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(timer);
        }
        element.textContent = Math.round(currentValue) + suffix;
    }, 20);
}

// Display results with animations
function displayResults(results) {
    resultsContainer.style.display = 'block';
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Animate BMR
    animateCounter('bmrValue', results.bmr, ' kcal/day');
    animateProgressBar('bmrProgress', Math.min((results.bmr / 2500) * 100, 100));
    
    // Animate TDEE
    animateCounter('tdeeValue', results.tdee, ' kcal/day');
    animateProgressBar('tdeeProgress', Math.min((results.tdee / 3500) * 100, 100));
    
    // Update macronutrients table
    setTimeout(() => {
        // Carbohydrates
        document.getElementById('carbsValue').textContent = results.macros.carbs.grams + 'g';
        document.getElementById('carbsCalories').textContent = results.macros.carbs.calories + ' cal';
        animateProgressBar('carbsBar', 50);
        
        // Protein
        document.getElementById('proteinValue').textContent = results.macros.protein.grams + 'g';
        document.getElementById('proteinCalories').textContent = results.macros.protein.calories + ' cal';
        animateProgressBar('proteinBar', 20);
        
        // Fat
        document.getElementById('fatValue').textContent = results.macros.fat.grams + 'g';
        document.getElementById('fatCalories').textContent = results.macros.fat.calories + ' cal';
        animateProgressBar('fatBar', 30);
        
        // Update totals in table footer
        const totalMacroGrams = results.macros.carbs.grams + results.macros.protein.grams + results.macros.fat.grams;
        document.getElementById('totalMacros').innerHTML = `<strong>${totalMacroGrams}g</strong>`;
        document.getElementById('totalCalories').innerHTML = `<strong>${results.tdee} cal</strong>`;
    }, 500);
    
    // Store current results
    currentResults = results;
}

// Goal adjustment functions
function adjustCaloriesForGoal(tdee, goal) {
    switch (goal) {
        case 'lose':
            return Math.round(tdee * 0.8); // 20% deficit
        case 'gain':
            return Math.round(tdee * 1.2); // 20% surplus
        case 'maintain':
        default:
            return tdee;
    }
}

// Handle goal button clicks
function handleGoalSelection() {
    const goalButtons = document.querySelectorAll('.goal-btn');
    const goalInfo = document.getElementById('goalInfo');
    
    goalButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            goalButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const goal = button.getAttribute('data-goal');
            const adjustedCalories = adjustCaloriesForGoal(currentResults.tdee, goal);
            
            let infoText = '';
            switch (goal) {
                case 'maintain':
                    infoText = `To maintain your current weight, stick to ${adjustedCalories} calories per day.`;
                    break;
                case 'lose':
                    infoText = `To lose weight safely (1-2 lbs per week), aim for ${adjustedCalories} calories per day. This creates a moderate deficit.`;
                    break;
                case 'gain':
                    infoText = `To gain weight gradually (0.5-1 lb per week), aim for ${adjustedCalories} calories per day. Focus on nutrient-dense foods.`;
                    break;
            }
            
            goalInfo.innerHTML = `<p><strong>Adjusted Daily Calories: ${adjustedCalories}</strong></p><p>${infoText}</p>`;
        });
    });
}

// Save results
function saveResults() {
    if (!currentResults) return;
    
    const savedResults = {
        ...currentResults,
        timestamp: new Date().toISOString(),
        id: Date.now()
    };
    
    let allResults = safeGetItem('nutritionResults') || [];
    allResults.unshift(savedResults); // Add to beginning
    
    // Keep only last 10 results
    if (allResults.length > 10) {
        allResults = allResults.slice(0, 10);
    }
    
    safeSetItem('nutritionResults', allResults);
    
    // Show success message
    showSuccessMessage('Recipe saved successfully!');
}

// Print results
function printResults() {
    if (!currentResults) return;
    
    const printWindow = window.open('', '_blank');
    const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>GreenBite Nutrition Results</title>
            <style>
                body { font-family: 'Lato', sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .result-section { margin-bottom: 20px; padding: 15px; border: 1px solid #ddd; }
                .result-value { font-size: 24px; font-weight: bold; color: #4CAF50; }
                .macro-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
                .macro-table th, .macro-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                .macro-table th { background-color: #f2f2f2; }
                .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>GreenBite Nutrition Calculator Results</h1>
                <p>Generated on: ${new Date().toLocaleDateString()}</p>
            </div>
            
            <div class="result-section">
                <h2>Basal Metabolic Rate (BMR)</h2>
                <div class="result-value">${currentResults.bmr} kcal/day</div>
                <p>The number of calories your body burns at rest.</p>
            </div>
            
            <div class="result-section">
                <h2>Total Daily Energy Expenditure (TDEE)</h2>
                <div class="result-value">${currentResults.tdee} kcal/day</div>
                <p>Your total daily calorie needs including activity.</p>
            </div>
            
            <div class="result-section">
                <h2>Daily Macronutrient Breakdown</h2>
                <table class="macro-table">
                    <tr>
                        <th>Macronutrient</th>
                        <th>Grams</th>
                        <th>Calories</th>
                        <th>Percentage</th>
                    </tr>
                    <tr>
                        <td>Carbohydrates</td>
                        <td>${currentResults.macros.carbs.grams}g</td>
                        <td>${currentResults.macros.carbs.calories} kcal</td>
                        <td>50%</td>
                    </tr>
                    <tr>
                        <td>Protein</td>
                        <td>${currentResults.macros.protein.grams}g</td>
                        <td>${currentResults.macros.protein.calories} kcal</td>
                        <td>20%</td>
                    </tr>
                    <tr>
                        <td>Fat</td>
                        <td>${currentResults.macros.fat.grams}g</td>
                        <td>${currentResults.macros.fat.calories} kcal</td>
                        <td>30%</td>
                    </tr>
                </table>
            </div>
            
            <div class="footer">
                <p>These calculations provide general estimates. Consult with a healthcare professional for personalized nutrition advice.</p>
                <p>&copy; 2024 GreenBite. All rights reserved.</p>
            </div>
        </body>
        </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
}

function showSuccessMessage(message = 'Success!') {
    const existingMsg = document.getElementById('temp-success-msg');
    if (existingMsg) existingMsg.remove();
    
    const successDiv = document.createElement('div');
    successDiv.id = 'temp-success-msg';
    successDiv.style.cssText = `
        position: fixed; top: 100px; right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white; padding: 1rem 2rem; border-radius: 10px;
        box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
        z-index: 3000; font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    successDiv.textContent = message;
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => successDiv.remove(), 300);
        }
    }, 3000);
}

// Form submission handler
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Get form values
    const age = parseFloat(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const activity = document.getElementById('activity').value;
    
    // Validate inputs
    let hasErrors = false;
    
    const ageError = validateAge(age);
    if (ageError) {
        displayError('age', ageError);
        hasErrors = true;
    }
    
    const genderError = validateGender(gender);
    if (genderError) {
        displayError('gender', genderError);
        hasErrors = true;
    }
    
    const heightError = validateHeight(height);
    if (heightError) {
        displayError('height', heightError);
        hasErrors = true;
    }
    
    const weightError = validateWeight(weight);
    if (weightError) {
        displayError('weight', weightError);
        hasErrors = true;
    }
    
    const activityError = validateActivity(activity);
    if (activityError) {
        displayError('activity', activityError);
        hasErrors = true;
    }
    
    // If there are errors, stop processing
    if (hasErrors) {
        return;
    }
    
    // Calculate results
    const bmr = calculateBMR(weight, height, age, gender);
    const tdee = calculateTDEE(bmr, activity);
    const macros = calculateMacros(tdee);
    
    const results = {
        bmr,
        tdee,
        macros,
        userInfo: {
            age,
            gender,
            height,
            weight,
            activity: parseFloat(activity)
        }
    };
    
    // Display results
    displayResults(results);
});

// Newsletter form handler
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        if (email) {
            let subscribedEmails = safeGetItem('subscribedEmails') || [];
            
            if (!subscribedEmails.includes(email)) {
                subscribedEmails.push(email);
                safeSetItem('subscribedEmails', subscribedEmails);
                alert('Thanks for subscribing to our nutrition newsletter!');
                newsletterForm.reset();
            } else {
                alert('You are already subscribed to our newsletter!');
            }
        }
    });
}

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Handle goal selection
    handleGoalSelection();
    
    // Save results button
    const saveButton = document.getElementById('saveResults');
    if (saveButton) {
        saveButton.addEventListener('click', saveResults);
    }
    
    // Print results button
    const printButton = document.getElementById('printResults');
    if (printButton) {
        printButton.addEventListener('click', printResults);
    }
    
    // Load and display any previously saved results
    const savedResults = safeGetItem('nutritionResults');
    if (savedResults && savedResults.length > 0) {
        console.log('Previous results available:', savedResults.length);
    }
    
    // Form input validation on blur
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            input.classList.remove('error');
            const errorElement = document.getElementById(input.id + '-error');
            if (errorElement && errorElement.textContent) {
                errorElement.textContent = '';
            }
        });
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { opacity: 0; transform: translateX(100%); }
        to { opacity: 1; transform: translateX(0); }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);