// ============================================================
//  CONFIGURATION
// ============================================================
const personName = "SAMUUU";
const senderName = "Your's Anshul";

// ============================================================
//  STATE
// ============================================================
let currentScreen = 1;
let isLetterUnfolded = false;
let isMusicPlaying = false;
let audioElement = null;
let fadeInterval = null;

// ============================================================
//  DOM REFS
// ============================================================
const screens = document.querySelectorAll('.screen');
const oldPaper = document.getElementById('oldPaper');
const unfoldBtn = document.getElementById('unfoldBtn');
const nextFromLetter = document.getElementById('nextFromLetter');
const replayBtn = document.getElementById('replayBtn');
const startMusicBtn = document.getElementById('startMusicBtn');
const confettiContainer = document.getElementById('confettiContainer');

// ============================================================
//  INIT
// ============================================================
function init() {
  // Update names
  document.querySelectorAll('.name-reveal span, .paper-content h3 span, .paper-content .signature span, .finale-signature span').forEach(el => {
    if (el) {
      if (el.closest('.signature') || el.closest('.finale-signature')) {
        el.textContent = senderName;
      } else {
        el.textContent = personName;
      }
    }
  });
  
  // Setup audio
  setupAudio();
  
  // Setup event listeners
  setupEventListeners();
  
  // Create visual elements
  createStars();
  createFloatingStars();
  
  // Show initial screen
  showScreen(1);
}

// ============================================================
//  AUDIO SYSTEM
// ============================================================
function setupAudio() {
  audioElement = new Audio();
  audioElement.loop = true;
  audioElement.volume = 0;
  audioElement.src = 'music.mp3';
  audioElement.load();
  
  // When music ends, restart with fade-in
  audioElement.addEventListener('ended', function() {
    if (isMusicPlaying) {
      this.currentTime = 0;
      this.play().catch(() => {});
    }
  });
}

function startMusicWithFade() {
  if (!audioElement) return;
  if (isMusicPlaying) return;
  
  isMusicPlaying = true;
  audioElement.volume = 0;
  audioElement.play().catch(() => {
    isMusicPlaying = false;
  });
  
  // Fade in: 0 to target volume (0.3) over 0.1 seconds
  const targetVolume = 0.3;
  const fadeSteps = 10;
  const stepTime = 100; // 0.1 seconds total
  let currentStep = 0;
  
  if (fadeInterval) clearInterval(fadeInterval);
  
  fadeInterval = setInterval(() => {
    currentStep++;
    const progress = currentStep / fadeSteps;
    audioElement.volume = Math.min(progress * targetVolume, targetVolume);
    
    if (currentStep >= fadeSteps) {
      clearInterval(fadeInterval);
      fadeInterval = null;
      audioElement.volume = targetVolume;
    }
  }, stepTime);
}

function stopMusicWithFade() {
  if (!audioElement) return;
  if (!isMusicPlaying) return;
  
  // Fade out: target volume to 0 over 0.1 seconds
  const startVolume = audioElement.volume;
  const fadeSteps = 10;
  const stepTime = 100; // 0.1 seconds total
  let currentStep = 0;
  
  if (fadeInterval) clearInterval(fadeInterval);
  
  fadeInterval = setInterval(() => {
    currentStep++;
    const progress = currentStep / fadeSteps;
    audioElement.volume = Math.max(startVolume * (1 - progress), 0);
    
    if (currentStep >= fadeSteps) {
      clearInterval(fadeInterval);
      fadeInterval = null;
      audioElement.pause();
      audioElement.currentTime = 0;
      isMusicPlaying = false;
    }
  }, stepTime);
}

function restartMusic() {
  // Stop current music with fade
  if (isMusicPlaying) {
    stopMusicWithFade();
  }
  
  // Reset audio element
  if (audioElement) {
    audioElement.currentTime = 0;
    audioElement.volume = 0;
  }
  
  // Start fresh
  setTimeout(() => {
    isMusicPlaying = false;
    startMusicWithFade();
  }, 150);
}

// ============================================================
//  SCREEN MANAGEMENT
// ============================================================
function showScreen(screenNumber) {
  screens.forEach(screen => screen.classList.remove('active'));
  const target = document.querySelector(`.screen[data-screen="${screenNumber}"]`);
  if (target) {
    target.classList.add('active');
    currentScreen = screenNumber;
  }
  
  if (screenNumber === 2) {
    isLetterUnfolded = false;
    oldPaper.classList.add('folded');
    oldPaper.classList.remove('unfolded');
    unfoldBtn.style.display = 'inline-block';
    nextFromLetter.style.display = 'none';
  }
  
  if (screenNumber === 4) {
    createHeartConfetti(60);
    setTimeout(() => createHeartConfetti(40), 1000);
  }
}

// ============================================================
//  LETTER UNFOLD
// ============================================================
function unfoldLetter() {
  if (isLetterUnfolded) return;
  isLetterUnfolded = true;
  oldPaper.classList.remove('folded');
  oldPaper.classList.add('unfolded');
  unfoldBtn.style.display = 'none';
  nextFromLetter.style.display = 'inline-block';
  createHeartConfetti(30);
}

// ============================================================
//  HEART CONFETTI
// ============================================================
function createHeartConfetti(count = 50) {
  const hearts = ['❤️', '💕', '💗', '💖', '💝', '✨', '🌹'];
  
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    piece.style.left = (Math.random() * 90 + 5) + '%';
    piece.style.top = '-30px';
    piece.style.fontSize = (16 + Math.random() * 24) + 'px';
    piece.style.animationDuration = (4 + Math.random() * 3) + 's';
    piece.style.animationDelay = (Math.random() * 1.5) + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.opacity = 0.7 + Math.random() * 0.3;
    confettiContainer.appendChild(piece);
    
    setTimeout(() => {
      piece.remove();
    }, 7000);
  }
}

// ============================================================
//  HEART BURST
// ============================================================
function heartBurst() {
  const hearts = ['❤️', '💕', '💗', '💖', '💝', '✨', '🌹'];
  for (let i = 0; i < 35; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-burst';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 180;
    heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
    heart.style.setProperty('--ty', Math.sin(angle) * distance - 80 + 'px');
    heart.style.left = (50 + Math.random() * 20 - 10) + '%';
    heart.style.top = (50 + Math.random() * 20 - 10) + '%';
    heart.style.fontSize = (20 + Math.random() * 30) + 'px';
    heart.style.animationDuration = (1.2 + Math.random() * 0.8) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2500);
  }
}

// ============================================================
//  CREATE STARS
// ============================================================
function createStars() {
  const bg = document.getElementById('starsBg');
  for (let i = 0; i < 150; i++) {
    const star = document.createElement('div');
    star.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: #fff;
      border-radius: 50%;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      opacity: ${Math.random() * 0.5 + 0.2};
      animation: twinkle ${2 + Math.random() * 3}s ease-in-out infinite alternate;
      animation-delay: ${Math.random() * 2}s;
    `;
    bg.appendChild(star);
  }
}

// ============================================================
//  FLOATING STARS
// ============================================================
function createFloatingStars() {
  const container = document.getElementById('floatingStars');
  const emojis = ['✨', '⭐', '🌟', '💫'];
  for (let i = 0; i < 15; i++) {
    const star = document.createElement('span');
    star.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    star.style.left = Math.random() * 100 + '%';
    star.style.fontSize = (15 + Math.random() * 20) + 'px';
    star.style.animationDelay = (Math.random() * 10) + 's';
    star.style.animationDuration = (8 + Math.random() * 6) + 's';
    container.appendChild(star);
  }
}

// ============================================================
//  EVENT LISTENERS
// ============================================================
function setupEventListeners() {
  // START MUSIC BUTTON - combines music start + screen navigation
  startMusicBtn.addEventListener('click', function(e) {
    // Start music with fade-in
    startMusicWithFade();
    
    // Navigate to screen 2
    showScreen(2);
    createHeartConfetti(20);
  });
  
  // Unfold letter
  unfoldBtn.addEventListener('click', unfoldLetter);
  
  // Next from letter
  nextFromLetter.addEventListener('click', () => {
    showScreen(3);
    createHeartConfetti(30);
  });
  
  // Navigation for other buttons
  document.querySelectorAll('[data-next]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const next = parseInt(e.target.dataset.next);
      showScreen(next);
      if (next === 3) {
        createHeartConfetti(30);
      }
    });
  });
  
  // REPLAY BUTTON - restarts everything including music
  replayBtn.addEventListener('click', () => {
    // Restart music from beginning
    restartMusic();
    
    // Reset everything
    showScreen(1);
    createHeartConfetti(20);
    isLetterUnfolded = false;
    oldPaper.classList.add('folded');
    oldPaper.classList.remove('unfolded');
    unfoldBtn.style.display = 'inline-block';
    nextFromLetter.style.display = 'none';
  });
}

// ============================================================
//  START
// ============================================================
document.addEventListener('DOMContentLoaded', init);