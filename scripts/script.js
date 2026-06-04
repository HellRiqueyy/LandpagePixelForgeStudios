const themeToggle = document.getElementById('themeToggle');
const root = document.body;
const storedTheme = localStorage.getItem('pixelforgeTheme');
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formSuccess = document.getElementById('formSuccess');
const navLinks = document.querySelectorAll('.main-nav a');
const sections = document.querySelectorAll('main section');

function applyTheme(theme) {
    if (theme === 'light') {
        root.classList.add('light-theme');
        themeToggle.textContent = '🌙 Modo Escuro';
    } else {
        root.classList.remove('light-theme');
        themeToggle.textContent = '☀️ Modo Claro';
    }
}

function toggleTheme() {
    const isLight = root.classList.contains('light-theme');
    const nextTheme = isLight ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem('pixelforgeTheme', nextTheme);
}

function activateNavLink() {
    let currentIndex = sections.length - 1;
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) currentIndex = index;
    });
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href').slice(1) === sections[currentIndex].id));
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
    const errorEl = document.getElementById(input.id + 'Error');
    errorEl.textContent = message;
    input.classList.add('invalid');
}

function clearError(input) {
    const errorEl = document.getElementById(input.id + 'Error');
    errorEl.textContent = '';
    input.classList.remove('invalid');
}

function smoothScroll(event) {
    const targetId = event.currentTarget.getAttribute('href').slice(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function animateCards() {
    document.querySelectorAll('.game-card, .testimonial-card, .hero-card, .contact-form, .video-wrapper').forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
            element.classList.add('visible');
        }
    });
}

if (storedTheme) {
    applyTheme(storedTheme);
} else {
    applyTheme('dark');
}

themeToggle.addEventListener('click', toggleTheme);
navLinks.forEach(anchor => anchor.addEventListener('click', smoothScroll));
window.addEventListener('scroll', activateNavLink);
window.addEventListener('scroll', animateCards);
window.addEventListener('load', () => {
    activateNavLink();
    animateCards();
});

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    let valid = true;
    formSuccess.textContent = '';

    if (!nameInput.value.trim()) {
        valid = false;
        showError(nameInput, 'Por favor informe seu nome.');
    } else {
        clearError(nameInput);
    }

    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
        valid = false;
        showError(emailInput, 'Informe um e-mail válido.');
    } else {
        clearError(emailInput);
    }

    if (!messageInput.value.trim()) {
        valid = false;
        showError(messageInput, 'Escreva uma mensagem.');
    } else {
        clearError(messageInput);
    }

    if (valid) {
        formSuccess.textContent = 'Mensagem enviada com sucesso! Em breve retornaremos.';
        contactForm.reset();
    }
});
