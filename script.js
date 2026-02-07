
const YOUR_PHOTO_FILE = 'photo.jpg'; 
const BACKGROUND_MUSIC = 'song.mp3'; 
// =========================

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set up elements
    setupPhoto();
    createBackgroundElements();
    setupMusic();
    setupNavigation();
    setupQuestionPage();
    
    // Start on page 1
    showPage(1);
    
    // Create initial animations
    setTimeout(createFloatingHearts, 500);
    setTimeout(createLeaves, 800);
    setTimeout(createSparkles, 1000);
});

// ===== SETUP FUNCTIONS =====
function setupPhoto() {
    const photoElement = document.getElementById('ourPhoto');
    if (photoElement) {
        photoElement.src = YOUR_PHOTO_FILE;
        photoElement.onerror = function() {
            console.log('Photo not found. Using placeholder.');
            this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="%239CAF88" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>';
            this.alt = 'Our Photo';
        };
    }
}

function createBackgroundElements() {
    createFloatingHearts();
    createLeaves();
    createSparkles();
}

// ===== MUSIC SYSTEM =====
function setupMusic() {
    const audio = document.getElementById('bgMusic');
    const volumeSlider = document.getElementById('volumeSlider');
    const musicBtn = document.getElementById('musicBtn');
    const musicText = document.querySelector('.music-text');
    
    // Set music source
    audio.src = BACKGROUND_MUSIC;
    audio.volume = 0.3; // 30% volume
    
    // Volume control
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            audio.volume = this.value / 100;
        });
    }
    
    // Auto-play with user interaction
    const tryPlayMusic = () => {
        audio.play().then(() => {
            if (musicText) musicText.textContent = 'Music On';
            if (musicBtn) musicBtn.style.borderColor = '#9CAF88';
        }).catch(error => {
            console.log('Autoplay blocked. Click to play.');
            if (musicText) musicText.textContent = 'Click to Play';
        });
    };
    
    // Try to play when user interacts
    document.addEventListener('click', tryPlayMusic, { once: true });
    
    // Update UI based on playback state
    audio.addEventListener('play', () => {
        if (musicText) musicText.textContent = 'Music On';
        if (musicBtn) musicBtn.style.borderColor = '#9CAF88';
    });
    
    audio.addEventListener('pause', () => {
        if (musicText) musicText.textContent = 'Music Off';
        if (musicBtn) musicBtn.style.borderColor = '#cccccc';
    });
    
    // Error handling
    audio.onerror = () => {
        console.error('Failed to load music.');
        if (musicText) musicText.textContent = 'Music Error';
    };
}

function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    const icon = musicBtn.querySelector('i');
    
    if (audio.paused) {
        audio.play().catch(e => {
            console.log('Playback failed:', e);
            alert('Click anywhere on the page first, then try the music button.');
        });
    } else {
        audio.pause();
    }
}

// ===== PAGE NAVIGATION =====
let currentPage = 1;
const totalPages = 4;

function showPage(pageNum) {
    // Update current page
    currentPage = pageNum;
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById('page' + pageNum);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Update navigation dots
        updateNavigationDots();
        
        // Add page transition effect
        createPageTransition();
    }
}

function nextPage() {
    if (currentPage < totalPages) {
        showPage(currentPage + 1);
    }
}

function setupNavigation() {
    // Dot click events
    document.querySelectorAll('.dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const pageNum = parseInt(this.getAttribute('data-page'));
            showPage(pageNum);
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextPage();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (currentPage > 1) showPage(currentPage - 1);
        }
    });
}

function updateNavigationDots() {
    document.querySelectorAll('.dot').forEach(dot => {
        const pageNum = parseInt(dot.getAttribute('data-page'));
        if (pageNum === currentPage) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function createPageTransition() {
    // Create floating hearts transition
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            createTransitionHeart();
        }, i * 60);
    }
}

// ===== BACKGROUND ANIMATIONS =====
function createFloatingHearts() {
    const container = document.getElementById('hearts');
    if (!container) return;
    
    const hearts = ['💚', '💕', '💗', '💓', '💞'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.opacity = Math.random() * 0.3 + 0.1;
        heart.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.pointerEvents = 'none';
        
        container.appendChild(heart);
    }
}

function createLeaves() {
    const container = document.getElementById('leaves');
    if (!container) return;
    
    for (let i = 0; i < 8; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf-decoration';
        leaf.style.position = 'absolute';
        leaf.style.left = Math.random() * 100 + 'vw';
        leaf.style.top = Math.random() * 100 + 'vh';
        leaf.style.transform = `rotate(${Math.random() * 360}deg) scale(${Math.random() * 0.5 + 0.5})`;
        leaf.style.animation = `float ${Math.random() * 15 + 15}s linear infinite`;
        leaf.style.animationDelay = Math.random() * 10 + 's';
        
        container.appendChild(leaf);
    }
}

function createSparkles() {
    const container = document.getElementById('sparkles');
    if (!container) return;
    
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.fontSize = (Math.random() * 20 + 10) + 'px';
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.opacity = '0';
        sparkle.style.animation = `sparkle ${Math.random() * 3 + 2}s infinite`;
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        sparkle.style.pointerEvents = 'none';
        
        container.appendChild(sparkle);
    }
}

function createTransitionHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💚';
    heart.style.position = 'fixed';
    heart.style.fontSize = '35px';
    heart.style.left = '50%';
    heart.style.top = '50%';
    heart.style.zIndex = '9999';
    heart.style.opacity = '0';
    heart.style.pointerEvents = 'none';
    heart.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(heart);
    
    heart.animate([
        { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
        { 
            opacity: 0, 
            transform: `translate(${Math.random() * 100 - 50}vw, ${Math.random() * 100 - 50}vh) scale(0)` 
        }
    ], {
        duration: 1000,
        easing: 'ease-out'
    }).onfinish = () => heart.remove();
}

// ===== PAGE 3: QUESTION PAGE INTERACTIONS =====
function setupQuestionPage() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const responseArea = document.getElementById('responseArea');
    
    if (!yesBtn || !noBtn) return;
    
    // YES Button - AESTHETIC CELEBRATION!
    yesBtn.addEventListener('click', function() {
        // Create beautiful celebration message
        responseArea.innerHTML = `
            <div class="celebration-message">
                <div class="celebration-text">That's a YES!</div>
                <div style="margin-top: 15px; font-size: 1.1rem; color: #9CAF88;">
                    <i class="fas fa-heart"></i> No takebacks! <i class="fas fa-heart"></i>
                </div>
            </div>
        `;
        
        // Animate the YES button
        yesBtn.innerHTML = '<i class="fas fa-heart-circle-check"></i><span>Forever Yours! 💚</span>';
        yesBtn.style.background = 'linear-gradient(135deg, #D4A8A8, #9CAF88, #C8D5B9)';
        yesBtn.style.animation = 'pulse 0.5s infinite';
        
        // Hide NO button
        noBtn.style.display = 'none';
        
        // Create MASSIVE celebration
        createMassiveCelebration();
        
        // Change to beautiful gradient background
        document.body.style.background = 'linear-gradient(135deg, #E8F0E3 0%, #C8D5B9 50%, #D4A8A8 100%)';
        document.body.style.backgroundSize = '400% 400%';
        
        // Add floating animation to background
        const style = document.createElement('style');
        style.textContent = `
            @keyframes gradientShift {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
        `;
        document.head.appendChild(style);
        document.body.style.animation = 'gradientShift 3s ease infinite';
        
        // Auto-advance to final page after 3 seconds
        setTimeout(() => {
            showPage(4);
            // Add hearts to final page
            createFinalHearts();
        }, 3000);
    });
    
    // NO Button - Runaway!
    let escapeCount = 0;
    
    noBtn.addEventListener('mouseover', function() {
        escapeCount++;
        moveButtonAway(noBtn);
        
        if (escapeCount > 2) {
            noBtn.style.fontSize = '0.9rem';
            noBtn.innerHTML = '<i class="fas fa-running"></i><span>Try YES instead!</span>';
            noBtn.style.padding = '15px 25px';
        }
    });
    
    noBtn.addEventListener('click', function(event) {
        event.preventDefault();
        event.stopPropagation();
        
        responseArea.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <div style="font-size: 1.6rem; color: #D4A8A8; margin-bottom: 8px;">😜 Nice try!</div>
                <div style="font-size: 1rem; color: #7D8B6F;">The YES button leads to endless love! 💚</div>
            </div>
        `;
        
        moveButtonAway(noBtn);
        
        const messages = [
            'Oops! Missed!',
            'Too slow!',
            'YES is better!',
            'Try again!',
            'Almost!'
        ];
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        noBtn.innerHTML = `<i class="fas fa-heart-crack"></i><span>${randomMsg}</span>`;
        
        return false;
    });
    
    // Mobile touch support
    noBtn.addEventListener('touchstart', function(event) {
        event.preventDefault();
        moveButtonAway(noBtn);
    });
}

function moveButtonAway(button) {
    const maxX = window.innerWidth - button.offsetWidth - 50;
    const maxY = window.innerHeight - button.offsetHeight - 50;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    button.style.left = newX + 'px';
    button.style.top = newY + 'px';
    button.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
    
    // Change color slightly
    const colors = ['#cccccc', '#aaaaaa', '#999999', '#888888'];
    button.style.background = `linear-gradient(135deg, ${colors[Math.floor(Math.random() * colors.length)]}, #777777)`;
}

// ===== MASSIVE CELEBRATION EFFECTS =====
function createMassiveCelebration() {
    // Create falling leaves and hearts
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            createFallingCelebration();
        }, i * 40);
    }
    
    // Create floating text
    const texts = ['YES!', 'LOVE!', 'FOREVER!', '💚', '💕', '🎉', '✨'];
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createFloatingCelebrationText(texts[Math.floor(Math.random() * texts.length)]);
        }, i * 200);
    }
    
    // Create sparkle bursts
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createSparkleBurst();
        }, i * 500);
    }
}

function createFallingCelebration() {
    const element = document.createElement('div');
    const elements = ['💚', '💕', '🍃', '✨', '💗', '💓'];
    element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
    element.style.position = 'fixed';
    element.style.fontSize = (Math.random() * 35 + 20) + 'px';
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = '-50px';
    element.style.zIndex = '9998';
    element.style.opacity = '0.9';
    element.style.pointerEvents = 'none';
    element.style.color = Math.random() > 0.5 ? '#9CAF88' : '#D4A8A8';
    element.style.textShadow = '0 0 10px rgba(255,255,255,0.8)';
    
    document.body.appendChild(element);
    
    element.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 3000 + 2000,
        easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
    }).onfinish = () => element.remove();
}

function createFloatingCelebrationText(text) {
    const floatText = document.createElement('div');
    floatText.textContent = text;
    floatText.style.position = 'fixed';
    floatText.style.fontSize = (Math.random() * 60 + 40) + 'px';
    floatText.style.fontWeight = 'bold';
    floatText.style.color = Math.random() > 0.5 ? '#9CAF88' : '#D4A8A8';
    floatText.style.left = Math.random() * 70 + 15 + 'vw';
    floatText.style.top = Math.random() * 70 + 15 + 'vh';
    floatText.style.zIndex = '9997';
    floatText.style.opacity = '0';
    floatText.style.pointerEvents = 'none';
    floatText.style.textShadow = '3px 3px 6px rgba(255,255,255,0.9)';
    floatText.style.fontFamily = 'Dancing Script, cursive';
    
    document.body.appendChild(floatText);
    
    floatText.animate([
        { opacity: 0, transform: 'scale(0.5)' },
        { opacity: 0.9, transform: 'scale(1.3)' },
        { opacity: 0, transform: 'scale(0.5)' }
    ], {
        duration: 3000,
        easing: 'ease-in-out'
    }).onfinish = () => floatText.remove();
}

function createSparkleBurst() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = centerX + 'px';
        sparkle.style.top = centerY + 'px';
        sparkle.style.fontSize = '25px';
        sparkle.style.zIndex = '9999';
        sparkle.style.opacity = '0';
        sparkle.style.pointerEvents = 'none';
        
        document.body.appendChild(sparkle);
        
        const angle = (i / 20) * Math.PI * 2;
        const distance = 150;
        
        sparkle.animate([
            { 
                opacity: 0, 
                transform: 'translate(0, 0) scale(0)' 
            },
            { 
                opacity: 1, 
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(1.5)` 
            },
            { 
                opacity: 0, 
                transform: `translate(${Math.cos(angle) * distance * 1.5}px, ${Math.sin(angle) * distance * 1.5}px) scale(0)` 
            }
        ], {
            duration: 1500,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    }
}

// ===== FINAL PAGE HEARTS =====
function createFinalHearts() {
    const container = document.getElementById('finalHearts');
    if (!container) return;
    
    // Clear container
    container.innerHTML = '';
    
    // Create floating hearts
    const hearts = ['💚', '💕', '💗', '💓'];
    
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.fontSize = (Math.random() * 25 + 20) + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.opacity = '0';
        heart.style.animation = `floatFinal ${Math.random() * 3 + 2}s ease-in-out infinite`;
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.pointerEvents = 'none';
        heart.style.filter = 'drop-shadow(0 2px 3px rgba(0,0,0,0.1))';
        
        container.appendChild(heart);
    }
    
    // Add animation
    const style = document.createElement('style');
    if (!document.querySelector('#finalFloatAnimation')) {
        style.id = 'finalFloatAnimation';
        style.textContent = `
            @keyframes floatFinal {
                0% { 
                    transform: translateY(0) rotate(0deg); 
                    opacity: 0; 
                }
                20% { 
                    opacity: 0.7; 
                }
                100% { 
                    transform: translateY(-50px) rotate(${Math.random() * 180}deg); 
                    opacity: 0; 
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Add CSS animations
document.head.insertAdjacentHTML('beforeend', `
    <style>
        @keyframes float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 0.7; }
            90% { opacity: 0.7; }
            100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
        
        @keyframes sparkle {
            0%, 100% { opacity: 0; transform: scale(0.5); }
            50% { opacity: 1; transform: scale(1.2); }
        }
    </style>
`);