// ===================================================
// CAASPP Portal Lookalike – JavaScript
// ===================================================

const signInBtn        = document.getElementById('sign-in-btn');
const continueGuestBtn = document.getElementById('continue-guest-btn');
const revealBackBtn    = document.getElementById('reveal-back-btn');

const loginScreen  = document.getElementById('login-screen');
const loginInfoBox = document.getElementById('login-info-box');
const revealScreen = document.getElementById('reveal-screen');

// Site toggle buttons
const opToggle   = document.getElementById('op-toggle');
const pracToggle = document.getElementById('prac-toggle');

// Elements that change between modes
const siteNav      = document.querySelector('.site-nav');
const navLeftText  = document.querySelector('.nav-left');
const cardDivider  = document.querySelector('.card-divider');
const guestSection = document.querySelector('.guest-section');

// Track current mode
let currentMode = 'practice'; // start on Practice (matches initial HTML state)

function switchToOperational() {
  if (currentMode === 'operational') return;
  currentMode = 'operational';

  // Toggle button active state
  opToggle.classList.add('active');
  pracToggle.classList.remove('active');

  // Nav bar: dark blue, "Operational Test Site"
  siteNav.classList.add('nav-operational');
  navLeftText.innerHTML = `
    <svg class="shield-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
    Operational Test Site`;

  // Hide guest section, card divider, and info box
  cardDivider.classList.add('hidden');
  guestSection.classList.add('hidden');
  loginInfoBox.classList.add('hidden');
}

function switchToPractice() {
  if (currentMode === 'practice') return;
  currentMode = 'practice';

  // Toggle button active state
  pracToggle.classList.add('active');
  opToggle.classList.remove('active');

  // Nav bar: green, "Practice and Training Test Site"
  siteNav.classList.remove('nav-operational');
  navLeftText.innerHTML = `
    <svg class="shield-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
    Practice and Training Test Site`;

  // Show guest section, card divider, and info box
  cardDivider.classList.remove('hidden');
  guestSection.classList.remove('hidden');
  loginInfoBox.classList.remove('hidden');
}

opToggle.addEventListener('click', switchToOperational);
pracToggle.addEventListener('click', switchToPractice);

// "Sign In" triggers the reveal
signInBtn.addEventListener('click', () => {
  showReveal();
});

// "Continue as Guest" also triggers the reveal
continueGuestBtn.addEventListener('click', () => {
  showReveal();
});

// "Go Back" button – restore the correct panel based on mode
revealBackBtn.addEventListener('click', () => {
  revealScreen.classList.add('hidden');
  loginScreen.classList.remove('hidden');
  if (currentMode === 'practice') {
    loginInfoBox.classList.remove('hidden');
  }
});

function showReveal() {
  loginScreen.classList.add('hidden');
  loginInfoBox.classList.add('hidden');
  revealScreen.classList.remove('hidden');
}

// Cosmetic: diagnostics & read-page buttons do nothing (UI fidelity)
document.getElementById('run-diagnostics-btn').addEventListener('click', () => {
  alert('Diagnostics: All systems normal. (This is a demo page.)');
});

document.getElementById('read-page-btn').addEventListener('click', () => {
  // no-op for fidelity
});

document.getElementById('accessibility-btn').addEventListener('click', () => {
  // no-op for fidelity
});
