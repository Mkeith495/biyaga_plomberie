// Menu Hamburger
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Animation optionnelle du bouton lui-même
    menuToggle.classList.toggle('open');
});

// Animation au Scroll (Reveal)
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const scrollReveal = () => {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
            el.classList.add('active-reveal');
        }
    });
};

window.addEventListener('scroll', scrollReveal);
// Lancer une fois au chargement
scrollReveal();