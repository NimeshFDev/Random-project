
// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navbar = document.getElementById('navbar');

function toggleMenu() {
    mobileMenu.classList.toggle('translate-x-full');
    document.body.classList.toggle('overflow-hidden');
}

mobileMenuBtn.addEventListener('click', toggleMenu);
closeMenuBtn.addEventListener('click', toggleMenu);

// Close menu when clicking a link
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('translate-x-full')) {
            toggleMenu();
        }
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
        navbar.classList.add('bg-dark/90');
    } else {
        navbar.classList.remove('shadow-lg');
        navbar.classList.remove('bg-dark/90');
    }
});

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Add reveal class to sections headers and cards
document.querySelectorAll('section > div > h2, section > div > p, .group, .bg-white\\/5').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Parallax-like effect for hero images (subtle)
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    const heroblobs = document.querySelectorAll('.blur-\\[120px\\]');
    
    heroblobs.forEach(blob => {
        const speed = 20;
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;

        // Simple smooth follow
        blob.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
    });
});
