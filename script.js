// ============================================
// Navigation Functionality
// ============================================

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// Smooth Scroll Animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.mission-card, .committee-card, .goal-item, .leader-card, .info-item, .stat-card');
    fadeElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// ============================================
// Registration Form Handling
// ============================================

const registrationForm = document.getElementById('registrationForm');

if (registrationForm) {
    // Initialize EmailJS (you'll need to set up EmailJS account and get your keys)
    // For now, we'll use a fallback method that opens email client
    
    registrationForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitButton = registrationForm.querySelector('.submit-button');
        const formMessage = document.getElementById('form-message');
        const buttonText = submitButton.querySelector('.button-text');
        
        // Get form data
        const formData = new FormData(registrationForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            school: formData.get('school'),
            grade: formData.get('grade'),
            committee: formData.get('committee'),
            experience: formData.get('experience') || 'Not specified',
            message: formData.get('message') || 'None'
        };
        
        // Show loading state
        submitButton.classList.add('loading');
        submitButton.disabled = true;
        formMessage.style.display = 'none';
        
        try {
            // Method 1: Try EmailJS if configured
            // Uncomment and configure if you set up EmailJS
            /*
            emailjs.init("YOUR_PUBLIC_KEY");
            await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
                to_email: "genanewmichael90@gmail.com",
                from_name: data.name,
                from_email: data.email,
                school: data.school,
                grade: data.grade,
                committee: data.committee,
                experience: data.experience,
                message: data.message
            });
            */
            
            // Method 2: Fallback - Open email client with pre-filled data
            const subject = encodeURIComponent(`MUN Registration - ${data.name}`);
            const body = encodeURIComponent(
                `New MUN Registration\n\n` +
                `Name: ${data.name}\n` +
                `Email: ${data.email}\n` +
                `School: ${data.school}\n` +
                `Grade: ${data.grade}\n` +
                `Committee Preference: ${data.committee}\n` +
                `MUN Experience: ${data.experience}\n` +
                `Additional Information: ${data.message}`
            );
            
            // Try to send via mailto (opens default email client)
            window.location.href = `mailto:genanewmichael90@gmail.com?subject=${subject}&body=${body}`;
            
            // Show success message
            setTimeout(() => {
                formMessage.className = 'form-message success';
                formMessage.textContent = 'Registration submitted successfully! Please check your email client to confirm. If it didn\'t open, please email us directly at genanewmichael90@gmail.com';
                formMessage.style.display = 'block';
                submitButton.classList.remove('loading');
                submitButton.disabled = false;
                registrationForm.reset();
                
                // Scroll to message
                formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 500);
            
        } catch (error) {
            console.error('Error submitting form:', error);
            formMessage.className = 'form-message error';
            formMessage.textContent = 'There was an error submitting your registration. Please email us directly at genanewmichael90@gmail.com with your registration details.';
            formMessage.style.display = 'block';
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

// ============================================
// Enhanced Form Validation
// ============================================

const formInputs = document.querySelectorAll('.registration-form input, .registration-form select, .registration-form textarea');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        validateField(input);
    });
    
    input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
            validateField(input);
        }
    });
});

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove previous error styling
    field.classList.remove('error');
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Show error if invalid
    if (!isValid) {
        field.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = errorMessage;
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        field.parentElement.appendChild(errorDiv);
    }
    
    return isValid;
}

// ============================================
// Smooth Page Transitions
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to page content
    const mainContent = document.querySelector('section:not(.hero):not(.page-header)');
    if (mainContent) {
        mainContent.style.opacity = '0';
        mainContent.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            mainContent.style.opacity = '1';
        }, 100);
    }
});

// ============================================
// Scroll to Top Functionality (Optional)
// ============================================

// Create scroll to top button
const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '↑';
scrollTopButton.className = 'scroll-top';
scrollTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #1e3a8a, #3b82f6);
    color: white;
    border: none;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopButton.style.opacity = '1';
        scrollTopButton.style.visibility = 'visible';
    } else {
        scrollTopButton.style.opacity = '0';
        scrollTopButton.style.visibility = 'hidden';
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopButton.addEventListener('mouseenter', () => {
    scrollTopButton.style.transform = 'translateY(-5px)';
    scrollTopButton.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
});

scrollTopButton.addEventListener('mouseleave', () => {
    scrollTopButton.style.transform = 'translateY(0)';
    scrollTopButton.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
});

// ============================================
// Hero Slideshow Functionality
// ============================================

function initHeroSlideshow() {
    const heroSlideshowContainer = document.querySelector('.hero-slideshow-container');
    if (!heroSlideshowContainer) return;

    const heroSlides = heroSlideshowContainer.querySelectorAll('.hero-slide');
    if (heroSlides.length === 0) return;

    let currentSlide = 0;

    function showSlide(index) {
        // Remove active class from all slides
        heroSlides.forEach(slide => slide.classList.remove('active'));
        
        // Add active class to current slide
        heroSlides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % heroSlides.length;
        showSlide(currentSlide);
    }

    // Initialize first slide
    showSlide(0);

    // Auto-rotate slides every 4 seconds
    setInterval(nextSlide, 4000);
}

// Initialize hero slideshow when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlideshow();
    initStatisticsCounter();
});

// ============================================
// Statistics Counter Animation
// ============================================

function initStatisticsCounter() {
    const statCards = document.querySelectorAll('.stat-card');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber && !statNumber.classList.contains('counted')) {
                    const target = parseInt(statNumber.getAttribute('data-target'));
                    statNumber.classList.add('counted');
                    animateCounter(statNumber, target);
                }
            }
        });
    }, observerOptions);

    statCards.forEach(card => {
        observer.observe(card);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const duration = 2500; // 2.5 seconds
    const stepTime = duration / 60;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// ============================================
// Add Error Styling to CSS dynamically
// ============================================

const style = document.createElement('style');
style.textContent = `
    .registration-form input.error,
    .registration-form select.error,
    .registration-form textarea.error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
`;
document.head.appendChild(style);

