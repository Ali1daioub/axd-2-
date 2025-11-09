// AXD Immobilien - Premium JavaScript

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(0, 0, 0, 0.98)';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
    }
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Store in localStorage (for now)
        const leads = JSON.parse(localStorage.getItem('axd_leads') || '[]');
        leads.push({
            ...data,
            date: new Date().toISOString()
        });
        localStorage.setItem('axd_leads', JSON.stringify(leads));
        
        // Show success message
        alert('Thank you for your inquiry! We will contact you within 24 hours.');
        
        // Reset form
        this.reset();
    });
}

// Property card buttons
document.querySelectorAll('.btn-property').forEach(button => {
    button.addEventListener('click', function() {
        const propertyName = this.closest('.property-card').querySelector('h3').textContent;
        alert(`Thank you for your interest in ${propertyName}. Please fill out the contact form below or call us directly.`);
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
});

// Animate numbers on scroll
function animateNumbers() {
    const stats = document.querySelectorAll('.stat h3');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                const number = parseInt(finalValue.replace(/[^\d]/g, ''));
                let current = 0;
                const increment = number / 50;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        current = number;
                        clearInterval(timer);
                        target.textContent = finalValue;
                    } else {
                        if (finalValue.includes('€')) {
                            target.textContent = `€${Math.floor(current / 1000000)}M+`;
                        } else if (finalValue.includes('%')) {
                            target.textContent = `${Math.floor(current)}%`;
                        } else if (finalValue.includes('+')) {
                            target.textContent = `${Math.floor(current)}+`;
                        } else {
                            target.textContent = Math.floor(current);
                        }
                    }
                }, 30);
                
                observer.unobserve(target);
            }
        });
    });
    
    stats.forEach(stat => {
        observer.observe(stat);
    });
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    animateNumbers();
    
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeInObserver.observe(section);
    });
});

// Mobile menu toggle (if you want to add a hamburger menu)
function createMobileMenu() {
    const nav = document.querySelector('nav');
    const navMenu = document.querySelector('.nav-menu');
    
    // Create hamburger button
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    hamburger.style.cssText = `
        display: none;
        flex-direction: column;
        gap: 4px;
        cursor: pointer;
        z-index: 1001;
    `;
    
    // Add hamburger styles
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .hamburger {
                display: flex !important;
            }
            .hamburger span {
                width: 25px;
                height: 3px;
                background: var(--gold);
                transition: all 0.3s;
            }
            .hamburger.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            .hamburger.active span:nth-child(2) {
                opacity: 0;
            }
            .hamburger.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
            .nav-menu.active {
                display: flex !important;
                position: fixed;
                top: 80px;
                left: 0;
                right: 0;
                background: rgba(0, 0, 0, 0.98);
                flex-direction: column;
                padding: 30px;
                border-top: 1px solid rgba(255, 215, 0, 0.2);
            }
        }
    `;
    document.head.appendChild(style);
    
    nav.appendChild(hamburger);
    
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

createMobileMenu();

// Add hover effect to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Typing effect for hero title (optional)
function typeWriter(element, text, speed = 50) {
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

// You can uncomment this to add typing effect to the hero title
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 30);
// }

// View leads (for admin)
document.addEventListener('keydown', function(e) {
    // Press Ctrl+L to view leads
    if (e.ctrlKey && e.key === 'l') {
        const leads = JSON.parse(localStorage.getItem('axd_leads') || '[]');
        if (leads.length > 0) {
            console.table(leads);
            alert(`You have ${leads.length} leads. Check the console (F12) for details.`);
        } else {
            alert('No leads yet.');
        }
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

console.log('AXD Immobilien website loaded successfully');
