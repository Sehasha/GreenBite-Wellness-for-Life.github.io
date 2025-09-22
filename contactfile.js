// DOM Elements
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeFAQ();
    initializeContactForm();
    initializeNewsletter();
    addScrollAnimations();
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

// FAQ Toggle Handler - FIXED
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const isActive = question.classList.contains('active');
            const answer = question.parentElement.querySelector('.faq-answer');
            
            // Close all other FAQs
            faqQuestions.forEach(q => {
                if (q !== question) {
                    q.classList.remove('active');
                    const otherAnswer = q.parentElement.querySelector('.faq-answer');
                    if (otherAnswer) {
                        otherAnswer.classList.remove('active');
                    }
                }
            });
            
            // Toggle current FAQ
            if (isActive) {
                question.classList.remove('active');
                answer.classList.remove('active');
            } else {
                question.classList.add('active');
                answer.classList.add('active');
            }
        });
    });

    // Keyboard navigation for FAQ
    faqQuestions.forEach(question => {
        question.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                question.click();
            }
        });
    });
}

// Contact Form Handler - FIXED
function initializeContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const formData = new FormData(contactForm);
        
        // Validate form
        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();
        const subject = formData.get('subject');
        const message = formData.get('message')?.trim();
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        if (!validateEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Add loading state
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="btn-loading">Sending...</span>';
        submitBtn.disabled = true;
        
        // Simulate form submission delay
        setTimeout(() => {
            // Store form data (simulating backend submission)
            try {
                let contactSubmissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
                contactSubmissions.push({
                    name,
                    email,
                    subject,
                    message,
                    submittedAt: new Date().toISOString()
                });
                localStorage.setItem('contactSubmissions', JSON.stringify(contactSubmissions));
            } catch (e) {
                console.log('Could not save to localStorage');
            }
            
            // Show success message - FIXED
            showMessage('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Remove loading state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
        }, 1500);
    });
    
    // Add input validation
    addInputValidation();
}

// Newsletter Form Handler - FIXED
function initializeNewsletter() {
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = newsletterForm.querySelector('button');
        const emailInput = document.getElementById('footerEmail');
        const email = emailInput.value.trim();
        
        if (!email) {
            showMessage('Please enter your email address.', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Store original button text
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;
        
        // Simulate subscription delay
        setTimeout(() => {
            try {
                let subscribedEmails = JSON.parse(localStorage.getItem('subscribedEmails') || '[]');
                
                if (subscribedEmails.includes(email)) {
                    showMessage('You are already subscribed to our newsletter!', 'info');
                } else {
                    subscribedEmails.push(email);
                    localStorage.setItem('subscribedEmails', JSON.stringify(subscribedEmails));
                    showMessage('Thank you for subscribing to our newsletter!', 'success');
                }
            } catch (e) {
                showMessage('Thank you for subscribing to our newsletter!', 'success');
            }
            
            // Reset form
            newsletterForm.reset();
            
            // Reset button after delay
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        }, 800);
    });
}

// Message Display Function - FIXED
function showMessage(text, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.temp-message');
    existingMessages.forEach(msg => msg.remove());
    
    const message = document.createElement('div');
    message.className = 'temp-message';
    message.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;
    
    // Set colors based on message type
    switch(type) {
        case 'success':
            message.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
            message.style.color = 'white';
            break;
        case 'error':
            message.style.background = 'linear-gradient(135deg, #f44336, #d32f2f)';
            message.style.color = 'white';
            break;
        case 'info':
            message.style.background = 'linear-gradient(135deg, #2196F3, #1976D2)';
            message.style.color = 'white';
            break;
        default:
            message.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
            message.style.color = 'white';
    }
    
    message.textContent = text;
    document.body.appendChild(message);
    
    // Remove message after delay
    setTimeout(() => {
        if (message.parentNode) {
            message.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => message.remove(), 300);
        }
    }, 4000);
}

// Email Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add Input Validation
function addInputValidation() {
    const inputs = document.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value.trim() === '') {
                input.style.borderColor = '#e53e3e';
                input.style.boxShadow = '0 0 0 3px rgba(229, 62, 62, 0.1)';
            } else if (input.type === 'email' && !validateEmail(input.value)) {
                input.style.borderColor = '#e53e3e';
                input.style.boxShadow = '0 0 0 3px rgba(229, 62, 62, 0.1)';
            } else {
                input.style.borderColor = '#4CAF50';
                input.style.boxShadow = '0 0 0 3px rgba(76, 175, 80, 0.1)';
            }
        });
        
        input.addEventListener('focus', () => {
            input.style.borderColor = '#667eea';
            input.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
        });
    });
}

// Scroll Animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.form-wrapper, .contact-info, .map-container, .faq-wrapper, .offering-card'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Smooth Scroll Handler
document.addEventListener('click', function(event) {
    const target = event.target;
    if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        event.preventDefault();
        const targetId = target.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    const navbar = event.target.closest('.navbar');
    const navLinks = document.getElementById('navLinks');
    
    if (!navbar && navLinks && navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
        const hamburger = document.getElementById('hamburger');
        if (hamburger) hamburger.classList.remove('active');
    }
});

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttled scroll handler for performance
const handleScroll = debounce(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const header = document.querySelector('.header');
    
    if (header) {
        if (scrollTop > 100) {
            header.style.background = 
                'linear-gradient(90deg, rgba(15, 32, 39, 0.95), rgba(32, 58, 67, 0.95), rgba(44, 83, 100, 0.95))';
        } else {
            header.style.background = 
                'linear-gradient(90deg, #0f2027, #203a43, #2c5364)';
        }
    }
}, 10);

// Add scroll listener
window.addEventListener('scroll', handleScroll);

// Form auto-save to prevent data loss (using memory instead of localStorage)
let formDataCache = {};

function saveFormData() {
    if (contactForm) {
        const formData = new FormData(contactForm);
        formDataCache = {
            name: formData.get('name') || '',
            email: formData.get('email') || '',
            subject: formData.get('subject') || '',
            message: formData.get('message') || ''
        };
    }
}

function restoreFormData() {
    if (contactForm && Object.keys(formDataCache).length > 0) {
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const subjectField = document.getElementById('subject');
        const messageField = document.getElementById('message');
        
        if (nameField && formDataCache.name) nameField.value = formDataCache.name;
        if (emailField && formDataCache.email) emailField.value = formDataCache.email;
        if (subjectField && formDataCache.subject) subjectField.value = formDataCache.subject;
        if (messageField && formDataCache.message) messageField.value = formDataCache.message;
    }
}

// Auto-save form data every 30 seconds
setInterval(saveFormData, 30000);

// Restore form data on page load
window.addEventListener('load', restoreFormData);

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
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
    
    .faq-question {
        transition: all 0.3s ease;
    }
    
    .faq-question.active {
        background: #4CAF50 !important;
        color: white !important;
    }
    
    .faq-answer {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease;
    }
    
    .faq-answer.active {
        max-height: 300px;
        padding: 1.5rem;
    }
    
    .faq-icon {
        transition: transform 0.3s ease;
    }
    
    .faq-question.active .faq-icon {
        transform: rotate(45deg);
    }
`;
document.head.appendChild(style);

// Console welcome message
console.log('GreenBite Contact Page Loaded Successfully!');