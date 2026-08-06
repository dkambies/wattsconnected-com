// Lightweight screenshot carousel: arrow buttons + dot indicators + scroll-snap.
(function () {
    const carousel = document.querySelector('[data-carousel]');
    if (!carousel) return;

    const track = carousel.querySelector('[data-carousel-track]');
    const prevButton = carousel.querySelector('[data-carousel-prev]');
    const nextButton = carousel.querySelector('[data-carousel-next]');
    const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
    const slides = Array.from(track.children);

    function currentIndex() {
        const scrollLeft = track.scrollLeft;
        const slideWidth = track.clientWidth;
        return Math.round(scrollLeft / slideWidth);
    }

    function scrollToIndex(index) {
        const wrapped = ((index % slides.length) + slides.length) % slides.length;
        track.scrollTo({
            left: wrapped * track.clientWidth,
            behavior: 'smooth'
        });
    }

    function updateDots() {
        const index = currentIndex();
        dots.forEach((dot, i) => {
            dot.classList.toggle('is-active', i === index);
        });
    }

    prevButton.addEventListener('click', () => scrollToIndex(currentIndex() - 1));
    nextButton.addEventListener('click', () => scrollToIndex(currentIndex() + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => scrollToIndex(i)));

    let scrollTimeout;
    track.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateDots, 80);
    });

    updateDots();
})();

// Mobile nav toggle: hamburger button opens/closes the site nav as a dropdown.
(function () {
    const toggle = document.querySelector('[data-nav-toggle]');
    const nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function closeNav() {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    function toggleNav() {
        const isOpen = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    }

    toggle.addEventListener('click', toggleNav);
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));
    document.addEventListener('click', (event) => {
        if (!nav.contains(event.target) && !toggle.contains(event.target)) {
            closeNav();
        }
    });
})();
