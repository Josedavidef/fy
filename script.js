// ====================================
// BACKGROUND MUSIC CONTROLLER
// ====================================
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicText = musicToggle.querySelector('.music-text');

// Set volume to low (30%)
bgMusic.volume = 0.3;

let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicText.textContent = 'Reproducir música';
        isPlaying = false;
    } else {
        bgMusic.play().then(() => {
            musicToggle.classList.add('playing');
            musicText.textContent = 'Pausar música';
            isPlaying = true;
        }).catch(error => {
            console.log('Error playing audio:', error);
        });
    }
});

// ====================================
// FLOATING HEARTS - MINIMAL
// ====================================
const heartsContainer = document.getElementById('heartsContainer');
const heartEmojis = ['💕', '💗', '💖', '❤️'];

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 1.5 + 0.8;
    heart.style.fontSize = size + 'rem';
    const duration = Math.random() * 5 + 6;
    heart.style.animationDuration = duration + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, (duration + 2) * 1000);
}

// Minimal hearts
setInterval(createHeart, 3000);
for (let i = 0; i < 3; i++) {
    setTimeout(createHeart, i * 800);
}

// ====================================
// STARS - MINIMAL
// ====================================
const starsContainer = document.getElementById('starsContainer');

function createStar() {
    const star = document.createElement('div');
    star.className = 'star';

    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';

    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';

    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (Math.random() * 2 + 2) + 's';

    starsContainer.appendChild(star);
}

// Minimal stars
for (let i = 0; i < 20; i++) {
    createStar();
}

// ====================================
// SNOWFLAKES - MINIMAL
// ====================================
const snowflakesContainer = document.getElementById('snowflakes');
const snowflakeChars = ['❄', '❅', '❆'];

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.textContent = snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)];

    snowflake.style.left = Math.random() * 100 + '%';

    const size = Math.random() * 1 + 0.5;
    snowflake.style.fontSize = size + 'rem';

    const duration = Math.random() * 5 + 5;
    snowflake.style.animationDuration = duration + 's';
    snowflake.style.animationDelay = Math.random() * 3 + 's';
    snowflake.style.opacity = Math.random() * 0.5 + 0.3;

    snowflakesContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, (duration + 3) * 1000);
}

// Minimal snowflakes
setInterval(createSnowflake, 2000);
for (let i = 0; i < 3; i++) {
    setTimeout(createSnowflake, i * 600);
}

// ====================================
// SCROLL ANIMATIONS - SIMPLE
// ====================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.letter-paragraph, .christmas-paragraph, .promise-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    fadeInObserver.observe(el);
});

const visibleStyles = document.createElement('style');
visibleStyles.textContent = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(visibleStyles);

// ====================================
// SMOOTH SCROLL
// ====================================
document.querySelector('.scroll-indicator').addEventListener('click', () => {
    document.querySelector('.letter-section').scrollIntoView({
        behavior: 'smooth'
    });
});

// ====================================
// SIMPLE PARALLAX
// ====================================
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const heroContent = document.querySelector('.hero-content');

            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
            }

            ticking = false;
        });
        ticking = true;
    }
});

// ====================================
// INITIALIZE PAGE
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease-in';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    bgMusic.load();
});

// ====================================
// CONSOLE
// ====================================
console.log('%c💕 Esta página fue creada con mucho amor 💕',
    'font-size: 20px; color: #ff1493; font-family: cursive;');
console.log('%cPara la persona más especial del mundo',
    'font-size: 14px; color: #ffd700;');
