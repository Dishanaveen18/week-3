// ============================================
// INTERACTIVE PORTFOLIO JAVASCRIPT
// ============================================

// ============================================
// 1. SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Add visual feedback
            targetSection.style.transform = 'scale(1.02)';
            setTimeout(() => {
                targetSection.style.transform = 'scale(1)';
            }, 300);
        }
    });
});

// ============================================
// 2. DYNAMIC TYPING EFFECT FOR HEADER
// ============================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing effect on page load
window.addEventListener('load', () => {
    const headerTitle = document.querySelector('header h1');
    if (headerTitle) {
        const originalText = headerTitle.textContent;
        typeWriter(headerTitle, originalText, 80);
    }
});

// ============================================
// 3. SCROLL PROGRESS INDICATOR
// ============================================
function createScrollProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #667eea, #764ba2, #f093fb);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
}

function updateScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
}

createScrollProgressBar();
window.addEventListener('scroll', updateScrollProgress);

// ============================================
// 4. SECTION FADE-IN ANIMATION ON SCROLL
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
});

// ============================================
// 5. SKILL PROGRESS BARS (DYNAMIC)
// ============================================
function createSkillBars() {
    const skillsSection = document.getElementById('skills');
    const skills = [
        { name: 'JavaScript', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'React.js', level: 80 },
        { name: 'Node.js', level: 85 },
        { name: 'Machine Learning', level: 75 },
        { name: 'MongoDB', level: 80 }
    ];
    
    const skillBarsContainer = document.createElement('div');
    skillBarsContainer.innerHTML = '<h3 style="margin-top: 2rem; color: #667eea;">Skill Proficiency</h3>';
    
    skills.forEach(skill => {
        const skillDiv = document.createElement('div');
        skillDiv.style.cssText = 'margin-bottom: 1.5rem;';
        
        skillDiv.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                <span style="font-weight: 600; color: #2d3748;">${skill.name}</span>
                <span style="color: #667eea; font-weight: 600;">${skill.level}%</span>
            </div>
            <div style="background: #e2e8f0; height: 10px; border-radius: 10px; overflow: hidden;">
                <div class="skill-progress" data-progress="${skill.level}" 
                     style="width: 0%; height: 100%; background: linear-gradient(90deg, #667eea, #764ba2); 
                     transition: width 1.5s ease; border-radius: 10px;"></div>
            </div>
        `;
        skillBarsContainer.appendChild(skillDiv);
    });
    
    skillsSection.appendChild(skillBarsContainer);
    
    // Animate skill bars when section is visible
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.skill-progress').forEach(bar => {
                    bar.style.width = bar.dataset.progress + '%';
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillObserver.observe(skillsSection);
}

// Initialize skill bars
window.addEventListener('load', createSkillBars);

// ============================================
// 6. PROJECT CARDS INTERACTIVE FEATURES
// ============================================
document.querySelectorAll('#projects article').forEach((article, index) => {
    // Add animation delay
    article.style.animationDelay = `${index * 0.1}s`;
    
    // Add click to expand/collapse
    article.style.cursor = 'pointer';
    let isExpanded = true;
    
    article.addEventListener('click', function(e) {
        if (!e.target.closest('a')) { // Don't trigger if clicking a link
            const lists = this.querySelectorAll('ul');
            lists.forEach(list => {
                if (isExpanded) {
                    list.style.display = 'none';
                    this.style.opacity = '0.7';
                } else {
                    list.style.display = 'block';
                    this.style.opacity = '1';
                }
            });
            isExpanded = !isExpanded;
        }
    });
});

// ============================================
// 7. FORM VALIDATION WITH ERROR MESSAGES
// ============================================
const contactForm = document.querySelector('footer form');

function createErrorMessage(input, message) {
    // Remove existing error
    const existingError = input.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Create new error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #e53e3e;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        animation: shake 0.3s ease;
    `;
    
    input.style.borderColor = '#e53e3e';
    input.parentElement.appendChild(errorDiv);
}

function removeErrorMessage(input) {
    const errorDiv = input.parentElement.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
    input.style.borderColor = '#e2e8f0';
}

function validateName(name) {
    if (name.trim() === '') {
        return 'Name is required';
    }
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters';
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        return 'Name can only contain letters and spaces';
    }
    return null;
}

function validateEmail(email) {
    if (email.trim() === '') {
        return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return null;
}

function validateMessage(message) {
    if (message.trim() === '') {
        return 'Message is required';
    }
    if (message.trim().length < 10) {
        return 'Message must be at least 10 characters';
    }
    if (message.trim().length > 500) {
        return 'Message must not exceed 500 characters';
    }
    return null;
}

// Real-time validation
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

if (nameInput) {
    nameInput.addEventListener('blur', function() {
        const error = validateName(this.value);
        if (error) {
            createErrorMessage(this, error);
        } else {
            removeErrorMessage(this);
        }
    });
    
    nameInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            removeErrorMessage(this);
        }
    });
}

if (emailInput) {
    emailInput.addEventListener('blur', function() {
        const error = validateEmail(this.value);
        if (error) {
            createErrorMessage(this, error);
        } else {
            removeErrorMessage(this);
        }
    });
    
    emailInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            removeErrorMessage(this);
        }
    });
}

if (messageInput) {
    messageInput.addEventListener('blur', function() {
        const error = validateMessage(this.value);
        if (error) {
            createErrorMessage(this, error);
        } else {
            removeErrorMessage(this);
        }
    });
    
    messageInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            removeErrorMessage(this);
        }
    });
}

// Form submission validation
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate all fields
        const nameError = validateName(nameInput.value);
        const emailError = validateEmail(emailInput.value);
        const messageError = validateMessage(messageInput.value);
        
        if (nameError) {
            createErrorMessage(nameInput, nameError);
            isValid = false;
        }
        
        if (emailError) {
            createErrorMessage(emailInput, emailError);
            isValid = false;
        }
        
        if (messageError) {
            createErrorMessage(messageInput, messageError);
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            showNotification('Message sent successfully! 🎉', 'success');
            
            // Submit the form after a short delay
            setTimeout(() => {
                this.submit();
            }, 1000);
        } else {
            showNotification('Please fix the errors before submitting', 'error');
        }
    });
}

// ============================================
// 8. NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    const bgColor = type === 'success' ? '#48bb78' : type === 'error' ? '#e53e3e' : '#667eea';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.5s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// ============================================
// 9. DARK MODE TOGGLE
// ============================================
function createDarkModeToggle() {
    const toggleButton = document.createElement('button');
    toggleButton.id = 'dark-mode-toggle';
    toggleButton.innerHTML = '🌙';
    toggleButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea, #764ba2);
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
        z-index: 1000;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    `;
    
    toggleButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(15deg)';
        this.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.6)';
    });
    
    toggleButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
        this.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
    });
    
    toggleButton.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            this.innerHTML = '☀️';
            applyDarkMode();
            localStorage.setItem('darkMode', 'enabled');
        } else {
            this.innerHTML = '🌙';
            removeDarkMode();
            localStorage.setItem('darkMode', 'disabled');
        }
    });
    
    document.body.appendChild(toggleButton);
    
    // Check for saved preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        toggleButton.innerHTML = '☀️';
        applyDarkMode();
    }
}

function applyDarkMode() {
    document.body.style.background = 'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)';
    document.body.style.color = '#e2e8f0';
    
    document.querySelectorAll('section, header, footer').forEach(el => {
        el.style.background = 'rgba(45, 55, 72, 0.95)';
        el.style.color = '#e2e8f0';
    });
}

function removeDarkMode() {
    document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    document.body.style.color = '#2d3748';
    
    document.querySelectorAll('section, header, footer').forEach(el => {
        el.style.background = 'rgba(255, 255, 255, 0.95)';
        el.style.color = '#2d3748';
    });
}

window.addEventListener('load', createDarkModeToggle);

// ============================================
// 10. VISITOR COUNTER
// ============================================
function createVisitorCounter() {
    let visits = localStorage.getItem('visitCount') || 0;
    visits = parseInt(visits) + 1;
    localStorage.setItem('visitCount', visits);
    
    const counterDiv = document.createElement('div');
    counterDiv.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        padding: 1rem 1.5rem;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        font-weight: 600;
        color: #667eea;
    `;
    counterDiv.innerHTML = `👁️ Visit #${visits}`;
    
    document.body.appendChild(counterDiv);
}

window.addEventListener('load', createVisitorCounter);

// ============================================
// 11. BACK TO TOP BUTTON
// ============================================
function createBackToTopButton() {
    const button = document.createElement('button');
    button.id = 'back-to-top';
    button.innerHTML = '↑';
    button.style.cssText = `
        position: fixed;
        bottom: 110px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.95);
        border: 2px solid #667eea;
        color: #667eea;
        font-size: 1.5rem;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
        z-index: 1000;
    `;
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.background = '#667eea';
        this.style.color = 'white';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = 'rgba(255, 255, 255, 0.95)';
        this.style.color = '#667eea';
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    document.body.appendChild(button);
}

window.addEventListener('load', createBackToTopButton);

// ============================================
// 12. ADD CSS ANIMATIONS
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c✨ Portfolio Loaded Successfully! ✨', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cDeveloped by Disha Naveen', 'color: #764ba2; font-size: 14px;');