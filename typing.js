/* ==========================================
   Typing Animation & Text Effects
   ========================================== */

// Typing animation configuration
const TYPING_CONFIG = {
    speed: 50,
    delay: 500,
    cursor: '|'
};

// Text to type in hero section
const HERO_TEXT = 'Disha';

// Setup typing animation on page load
function initTypingAnimation() {
    const typingText = document.getElementById('typingText');
    
    if (typingText) {
        typeText(typingText, HERO_TEXT, TYPING_CONFIG.speed);
    }
}

// Core typing animation function
function typeText(element, text, speed = TYPING_CONFIG.speed) {
    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            // Animation complete
        }
    }

    type();
}

// Erase text animation
function eraseText(element, speed = TYPING_CONFIG.speed) {
    let text = element.textContent;
    
    function erase() {
        if (text.length > 0) {
            text = text.substring(0, text.length - 1);
            element.textContent = text;
            setTimeout(erase, speed);
        }
    }

    erase();
}

// Typing animation with multiple words
function typeMultipleWords(element, words, speed = TYPING_CONFIG.speed, deleteSpeed = TYPING_CONFIG.speed) {
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWord() {
        const word = words[wordIndex];
        
        if (isDeleting) {
            element.textContent = word.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(typeWord, TYPING_CONFIG.delay);
            } else {
                setTimeout(typeWord, deleteSpeed);
            }
        } else {
            element.textContent = word.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === word.length) {
                isDeleting = true;
                setTimeout(typeWord, TYPING_CONFIG.delay);
            } else {
                setTimeout(typeWord, speed);
            }
        }
    }

    typeWord();
}

// Animated text reveal
function revealText(element, text, speed = 50) {
    const words = text.split(' ');
    element.innerHTML = '';
    
    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.textContent = word + ' ';
        span.style.opacity = '0';
        span.style.animation = `fadeIn 0.5s ease forwards ${index * 0.1}s`;
        element.appendChild(span);
    });
}

// Character-by-character reveal with color
function revealWithColor(element, text, colors = []) {
    element.innerHTML = '';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.opacity = '0';
        
        if (colors[index % colors.length]) {
            span.style.color = colors[index % colors.length];
        }
        
        span.style.animation = `fadeIn 0.5s ease forwards ${index * 0.05}s`;
        element.appendChild(span);
    });
}

// Gradient text animation
function animateGradientText(element, colors = ['#667eea', '#764ba2', '#f093fb']) {
    const text = element.textContent;
    element.innerHTML = '';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.background = `linear-gradient(90deg, ${colors.join(', ')})`;
        span.style.backgroundSize = '200% 200%';
        span.style.backgroundClip = 'text';
        span.style.webkitBackgroundClip = 'text';
        span.style.webkitTextFillColor = 'transparent';
        span.style.animation = `gradientShift 3s ease infinite ${index * 0.1}s`;
        element.appendChild(span);
    });
}

// Flip text animation
function flipText(element, text) {
    element.innerHTML = '';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.animation = `flipIn 0.6s ease ${index * 0.05}s`;
        element.appendChild(span);
    });
}

// Wave text animation
function waveText(element, text) {
    element.innerHTML = '';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.animation = `wave 1s ease-in-out infinite ${index * 0.1}s`;
        element.appendChild(span);
    });
}

// Bounce text animation
function bounceText(element, text) {
    element.innerHTML = '';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.animation = `bounceIn 0.8s ease ${index * 0.05}s`;
        element.appendChild(span);
    });
}

// Glitch text animation
function glitchText(element, text) {
    element.textContent = text;
    element.style.position = 'relative';
    
    // Create pseudo-elements for glitch effect
    const style = document.createElement('style');
    style.textContent = `
        .glitch-text::before,
        .glitch-text::after {
            content: attr(data-text);
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
        }
        
        .glitch-text::before {
            animation: glitch-1 0.3s infinite;
            color: #ff00ff;
            z-index: -1;
        }
        
        .glitch-text::after {
            animation: glitch-2 0.3s infinite;
            color: #00ffff;
            z-index: -2;
        }
        
        @keyframes glitch-1 {
            0% {
                clip-path: inset(40% 0 61% 0);
                transform: translate(0);
            }
            20% {
                clip-path: inset(92% 0 1% 0);
                transform: translate(-2px, 2px);
            }
            40% {
                clip-path: inset(43% 0 1% 0);
                transform: translate(-2px, -2px);
            }
            60% {
                clip-path: inset(25% 0 58% 0);
                transform: translate(2px, -2px);
            }
            80% {
                clip-path: inset(54% 0 7% 0);
                transform: translate(2px, 2px);
            }
            100% {
                clip-path: inset(58% 0 43% 0);
                transform: translate(0);
            }
        }
        
        @keyframes glitch-2 {
            0% {
                clip-path: inset(27% 0 58% 0);
                transform: translate(0);
            }
            20% {
                clip-path: inset(1% 0 82% 0);
                transform: translate(2px, 2px);
            }
            40% {
                clip-path: inset(58% 0 37% 0);
                transform: translate(-2px, 2px);
            }
            60% {
                clip-path: inset(73% 0 1% 0);
                transform: translate(-2px, -2px);
            }
            80% {
                clip-path: inset(37% 0 58% 0);
                transform: translate(2px, -2px);
            }
            100% {
                clip-path: inset(0% 0 100% 0);
                transform: translate(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    element.classList.add('glitch-text');
    element.setAttribute('data-text', text);
}

// Shimmer text effect
function shimmerText(element, text) {
    element.textContent = text;
    element.style.background = `linear-gradient(90deg, 
        currentColor 0%, 
        currentColor 20%, 
        #ddd 50%, 
        currentColor 80%, 
        currentColor 100%)`;
    element.style.backgroundSize = '200% auto';
    element.style.backgroundClip = 'text';
    element.style.webkitBackgroundClip = 'text';
    element.style.webkitTextFillColor = 'transparent';
    element.style.animation = 'shimmer 2s infinite';
}

// Rainbow text animation
function rainbowText(element, text) {
    const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    element.innerHTML = '';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.color = colors[index % colors.length];
        span.style.animation = `pulse 1s ease-in-out infinite ${index * 0.1}s`;
        element.appendChild(span);
    });
}

// Initialize typing animation when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTypingAnimation);
} else {
    initTypingAnimation();
}

// Export text animation functions
window.textUtils = {
    typeText,
    eraseText,
    typeMultipleWords,
    revealText,
    revealWithColor,
    animateGradientText,
    flipText,
    waveText,
    bounceText,
    glitchText,
    shimmerText,
    rainbowText
};
