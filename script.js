document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.navbar nav');
    const navLinks = document.querySelectorAll('.navbar nav ul li a');

    // Toggle navigasi di mobile
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('open');
    });

    // Tutup navigasi saat link diklik (untuk smooth scroll)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
            }
        });
    });

    // Fitur Tambahan: Efek muncul saat scroll (Opsional, untuk sentuhan modern)
    const sections = document.querySelectorAll('.content-section, .feature-section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
});