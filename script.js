const header = document.getElementById("header");

if (header) {
    const updateHeaderState = () => {
        header.classList.toggle("scrolled", window.scrollY > 50);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
}

const counters = document.querySelectorAll('.counter');

const animateCounters = () => {
    counters.forEach((counter) => {
        const target = Number(counter.dataset.target || 0);
        const suffix = counter.dataset.suffix || '';
        const duration = 1200;
        const startTime = performance.now();

        const step = (currentTime) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const value = Math.floor(progress * target);
            counter.textContent = `${value}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                counter.textContent = `${target}${suffix}`;
            }
        };

        requestAnimationFrame(step);
    });
};

const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {
            element.classList.add('visible');
        }
    });
};

window.addEventListener('load', () => {
    animateCounters();
    revealOnScroll();
});

window.addEventListener('scroll', revealOnScroll, { passive: true });