/* ==========================================
   Advanced Animations
   ========================================== */

// Setup on scroll animations
function setupAdvancedAnimations() {
    observeElements();
    setupTextAnimations();
}

// Observe elements for scroll animations
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateElement(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('[class*="fade-in"], [class*="slide-"], [class*="zoom-"]').forEach(el => {
        observer.observe(el);
    });
}

// Animate individual element
function animateElement(element) {
    element.style.opacity = '1';
    element.style.transform = 'translate(0, 0) scale(1) rotate(0deg)';
}

// Text animations
function setupTextAnimations() {
    // Animate text on scroll
    const textElements = document.querySelectorAll('h1, h2, h3, p');
    
    textElements.forEach(el => {
        const text = el.textContent;
        if (text.length > 0 && el.closest('.animate-text')) {
            // Split text into characters
            el.innerHTML = text.split('').map(char => 
                `<span class="text-char" style="opacity: 0;">${char}</span>`
            ).join('');
            
            // Animate characters
            const chars = el.querySelectorAll('.text-char');
            chars.forEach((char, index) => {
                char.style.animation = `fadeIn 0.5s ease forwards ${index * 0.05}s`;
            });
        }
    });
}

// Number counter animation
function animateNumbers() {
    const numbers = document.querySelectorAll('[data-target]');
    
    numbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current);
            }
        }, 30);
    });
}

// Line drawing animation (SVG)
function animateSVGPath() {
    const paths = document.querySelectorAll('path');
    
    paths.forEach(path => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        path.style.animation = `drawStroke 2s ease-in-out forwards`;
    });
}

// Add CSS animation for SVG drawing
const style = document.createElement('style');
style.textContent = `
    @keyframes drawStroke {
        from {
            stroke-dashoffset: ${SVGPathElement.prototype.getTotalLength ? 'var(--length)' : '0'};
        }
        to {
            stroke-dashoffset: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect on scroll
function setupParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-parallax');
            const yPos = window.scrollY * speed;
            el.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Staggered animation for lists
function animateListItems() {
    const lists = document.querySelectorAll('.animate-list');
    
    lists.forEach(list => {
        const items = list.querySelectorAll('li');
        items.forEach((item, index) => {
            item.style.animation = `slideUp 0.6s ease forwards ${index * 0.1}s`;
        });
    });
}

// Intersection observer for complex animations
function setupComplexAnimations() {
    const complexElements = document.querySelectorAll('.complex-animation');
    
    const complexObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                complexObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    complexElements.forEach(el => complexObserver.observe(el));
}

// Morph animation
function setupMorphAnimation() {
    const morphElements = document.querySelectorAll('[data-morph]');
    
    morphElements.forEach(el => {
        const shapes = el.getAttribute('data-morph').split(',');
        let currentShape = 0;
        
        setInterval(() => {
            currentShape = (currentShape + 1) % shapes.length;
            el.style.borderRadius = shapes[currentShape];
        }, 3000);
    });
}

// Gradient animation
function setupGradientAnimation() {
    const gradientElements = document.querySelectorAll('.gradient-animation');
    
    gradientElements.forEach(el => {
        const colors = [
            'linear-gradient(45deg, #667eea, #764ba2)',
            'linear-gradient(45deg, #764ba2, #f093fb)',
            'linear-gradient(45deg, #f093fb, #667eea)'
        ];
        
        let colorIndex = 0;
        
        setInterval(() => {
            el.style.background = colors[colorIndex];
            colorIndex = (colorIndex + 1) % colors.length;
        }, 3000);
    });
}

// Flip card animation
function setupFlipCards() {
    const flipCards = document.querySelectorAll('.flip-card');
    
    flipCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'rotateY(180deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'rotateY(0deg)';
        });
    });
}

// Bounce animation on demand
function bounceElement(element) {
    element.style.animation = 'bounceIn 0.6s ease-in-out';
    
    element.addEventListener('animationend', () => {
        element.style.animation = '';
    }, { once: true });
}

// Shake animation
function shakeElement(element) {
    element.style.animation = 'jello 0.9s ease-in-out';
    
    element.addEventListener('animationend', () => {
        element.style.animation = '';
    }, { once: true });
}

// Fade in animation with delay
function fadeInWithDelay(elements, delay = 0.1) {
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animation = `fadeIn 0.8s ease ${index * delay}s forwards`;
    });
}

// Slide in animation
function slideInWithDirection(element, direction = 'left', distance = 100) {
    const transform = direction === 'left' 
        ? `translateX(-${distance}px)` 
        : `translateX(${distance}px)`;
    
    element.style.transform = transform;
    element.style.opacity = '0';
    
    setTimeout(() => {
        element.style.transition = 'all 0.8s ease-out';
        element.style.transform = 'translateX(0)';
        element.style.opacity = '1';
    }, 50);
}

// Scale animation
function scaleElement(element, scale = 1.1) {
    element.style.transition = 'transform 0.3s ease';
    element.style.transform = `scale(${scale})`;
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = 'scale(1)';
    }, { once: true });
}

// Rotate animation
function rotateElement(element, degrees = 360, duration = 1000) {
    element.style.transition = `transform ${duration}ms ease-in-out`;
    element.style.transform = `rotate(${degrees}deg)`;
}

// Initialize all animations on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupAdvancedAnimations);
} else {
    setupAdvancedAnimations();
}

// Setup additional animations
window.addEventListener('load', () => {
    setupParallax();
    animateListItems();
    setupComplexAnimations();
    setupMorphAnimation();
    setupGradientAnimation();
    setupFlipCards();
});

// Export animation functions
window.animationUtils = {
    bounceElement,
    shakeElement,
    fadeInWithDelay,
    slideInWithDirection,
    scaleElement,
    rotateElement,
    animateNumbers
};
