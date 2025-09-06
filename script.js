// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Background Music Control
    const backgroundMusic = document.getElementById('backgroundMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');
    let isPlaying = false;
    
    // Set volume to a comfortable level
    backgroundMusic.volume = 0.3;
    
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            backgroundMusic.pause();
            musicIcon.textContent = '🎵';
            musicText.textContent = 'Reproducir Música';
            musicToggle.classList.remove('playing');
            isPlaying = false;
        } else {
            backgroundMusic.play().catch(error => {
                console.log('Error playing music:', error);
                // If online sources fail, try local file
                backgroundMusic.src = 'me enamore.mp3';
                backgroundMusic.play().catch(err => {
                    console.log('Local music file not found:', err);
                    musicText.textContent = 'Música no disponible';
                });
            });
            musicIcon.textContent = '🎶';
            musicText.textContent = 'Pausar Música';
            musicToggle.classList.add('playing');
            isPlaying = true;
        }
    });
    
    // Force auto-play on any user interaction
    function enableAutoPlay() {
        backgroundMusic.play().then(() => {
            musicIcon.textContent = '🎶';
            musicText.textContent = 'Pausar Música';
            musicToggle.classList.add('playing');
            isPlaying = true;
            // Remove event listeners after successful play
            document.removeEventListener('click', enableAutoPlay);
            document.removeEventListener('keydown', enableAutoPlay);
            document.removeEventListener('scroll', enableAutoPlay);
            document.removeEventListener('mousemove', enableAutoPlay);
        }).catch(() => {
            console.log('Auto-play still blocked');
        });
    }
    
    // Try immediate auto-play
    backgroundMusic.play().then(() => {
        musicIcon.textContent = '🎶';
        musicText.textContent = 'Pausar Música';
        musicToggle.classList.add('playing');
        isPlaying = true;
    }).catch(() => {
        // If blocked, wait for any user interaction
        document.addEventListener('click', enableAutoPlay, { once: true });
        document.addEventListener('keydown', enableAutoPlay, { once: true });
        document.addEventListener('scroll', enableAutoPlay, { once: true });
        document.addEventListener('mousemove', enableAutoPlay, { once: true });
        
        // Also try after a delay
        setTimeout(() => {
            enableAutoPlay();
        }, 1000);
    });
    
    // Interactive love button
    const loveButton = document.getElementById('loveButton');
    const surpriseMessage = document.getElementById('surpriseMessage');
    
    loveButton.addEventListener('click', function() {
        // Show surprise message
        surpriseMessage.classList.add('show');
        
        // Create floating hearts animation
        createFloatingHearts();
        
        // Change button text temporarily
        const originalText = loveButton.textContent;
        loveButton.textContent = '¡Te amo FATIMA! 💛💖';
        loveButton.style.background = 'linear-gradient(45deg, #d946ef, #f59e0b, #ec4899)';
        
        // Reset button after 3 seconds
        setTimeout(() => {
            loveButton.textContent = originalText;
            loveButton.style.background = 'linear-gradient(45deg, #ff6b9d, #ff8a80)';
        }, 3000);
        
        // Hide surprise message after 5 seconds
        setTimeout(() => {
            surpriseMessage.classList.remove('show');
        }, 5000);
    });
    
    // Function to create floating hearts
    function createFloatingHearts() {
        const heartsContainer = document.querySelector('.floating-hearts');
        heartsContainer.innerHTML = ''; // Clear previous hearts
        
        const emojis = ['💛', '💖', '💛', '💖', '💛', '💖'];
        
        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            heart.style.position = 'absolute';
            heart.style.fontSize = Math.random() * 25 + 20 + 'px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.opacity = '0';
            heart.style.pointerEvents = 'none';
            heart.style.animation = `floatUp ${Math.random() * 2 + 3}s ease-out forwards`;
            heart.style.animationDelay = Math.random() * 2 + 's';
            
            heartsContainer.appendChild(heart);
        }
        
        // Remove hearts after animation
        setTimeout(() => {
            heartsContainer.innerHTML = '';
        }, 6000);
    }
    
    // Add floating hearts animation keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                opacity: 1;
                transform: translateY(0) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translateY(-200px) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.message-card, .reason-card, .photo-placeholder');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add hover effects to photo placeholders
    const photoPlaceholders = document.querySelectorAll('.photo-placeholder');
    photoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        placeholder.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click effect
        placeholder.addEventListener('click', function() {
            const icon = this.querySelector('.photo-icon');
            icon.style.transform = 'scale(1.3)';
            icon.style.transition = 'transform 0.3s ease';
            
            setTimeout(() => {
                icon.style.transform = 'scale(1)';
            }, 300);
        });
    });
    
    // Add hover effects to reason cards
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.reason-icon');
            icon.style.transform = 'scale(1.2) rotate(10deg)';
            icon.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.reason-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Smooth scrolling for any internal links (if added later)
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
    
    // Add magical sparkle effect on mouse move
    document.addEventListener('mousemove', function(e) {
        if (Math.random() < 0.15) { // 15% chance to create sparkle
            createSparkle(e.clientX, e.clientY);
        }
    });
    
    function createSparkle(x, y) {
        const sparkles = ['💛', '💖', '💛', '💖', '💛'];
        const sparkle = document.createElement('div');
        sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.fontSize = Math.random() * 8 + 12 + 'px';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'sparkleEffect 1.5s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (document.body.contains(sparkle)) {
                document.body.removeChild(sparkle);
            }
        }, 1500);
    }
    
    // Add sparkle animation
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleEffect {
            0% {
                opacity: 1;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(sparkleStyle);
    
    // Add typing effect to the main title
    const mainTitle = document.querySelector('.main-title');
    const originalTitle = mainTitle.textContent;
    mainTitle.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalTitle.length) {
            mainTitle.textContent += originalTitle.charAt(i);
            i++;
            setTimeout(typeWriter, 150);
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
    
    // Add pulse effect to heart
    const heart = document.querySelector('.heart');
    setInterval(() => {
        heart.style.transform = 'rotate(-45deg) scale(1.1)';
        setTimeout(() => {
            heart.style.transform = 'rotate(-45deg) scale(1)';
        }, 200);
    }, 2000);
    
    console.log('💛💖 Página de amor para FATIMA ALEXANDRA cargada con éxito 💛💖');
});
