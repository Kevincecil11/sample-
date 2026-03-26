/* =============================================
   Spaces & Design — Animations & Interactions
============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ── Navbar scroll behavior ──
    const navbar = document.getElementById('navbar');
    const projectsSection = document.getElementById('projects');

    function updateNavbar() {
        const scrollY = window.scrollY;
        const projectsEnd = projectsSection
            ? projectsSection.offsetTop + projectsSection.offsetHeight
            : window.innerHeight;

        if (scrollY > 100) {
            // After hero area, switch to dark navbar
            navbar.classList.add('scrolled-dark');
        } else {
            navbar.classList.remove('scrolled-dark');
        }
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();


    // ── Intersection Observer for fade-up animations ──
    const animElements = document.querySelectorAll('[data-animate="fade-up"]');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
    });

    animElements.forEach(el => fadeObserver.observe(el));


    // ── Counter animation for stats ──
    const statElements = document.querySelectorAll('[data-animate="count"]');

    function animateCounter(el) {
        const target = parseInt(el.dataset.target);
        const numberEl = el.querySelector('.stat-number');
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            numberEl.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animateCounter(entry.target);
                countObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    statElements.forEach(el => countObserver.observe(el));


    // ── Smooth parallax on project images ──
    const projectSlides = document.querySelectorAll('.project-slide');

    function updateParallax() {
        const scrollY = window.scrollY;

        projectSlides.forEach(slide => {
            const rect = slide.getBoundingClientRect();
            const slideTop = rect.top;
            const img = slide.querySelector('.project-bg img');

            if (img && slideTop < window.innerHeight && slideTop > -window.innerHeight) {
                const parallaxOffset = slideTop * 0.15;
                img.style.transform = `translateY(${parallaxOffset}px) scale(1.1)`;
            }
        });
    }

    window.addEventListener('scroll', updateParallax, { passive: true });
    updateParallax();


    // ── Project info fade-in on scroll ──
    const projectInfos = document.querySelectorAll('.project-info');

    function updateProjectInfos() {
        projectSlides.forEach(slide => {
            const rect = slide.getBoundingClientRect();
            const info = slide.querySelector('.project-info');
            if (!info) return;

            // Fade in when the slide is fully in view (sticky active)
            if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
                info.style.opacity = '1';
                info.style.transform = 'translateY(0)';
            } else if (rect.top >= 0 && rect.top < window.innerHeight * 0.3) {
                info.style.opacity = '1';
                info.style.transform = 'translateY(0)';
            } else {
                info.style.opacity = '0';
                info.style.transform = 'translateY(20px)';
            }
        });
    }

    // Add transition style to project infos
    projectInfos.forEach(info => {
        info.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    window.addEventListener('scroll', updateProjectInfos, { passive: true });
    updateProjectInfos();


    // ── Navbar dropdown interactions (for touch devices) ──
    const dropdownItems = document.querySelectorAll('.has-dropdown');

    dropdownItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (window.innerWidth < 992) {
                e.preventDefault();
                item.classList.toggle('active');
            }
        });
    });


    // ── Awards marquee pause on hover ──
    const marqueeTrack = document.querySelector('.awards-track');
    if (marqueeTrack) {
        marqueeTrack.addEventListener('mouseenter', () => {
            marqueeTrack.style.animationPlayState = 'paused';
        });
        marqueeTrack.addEventListener('mouseleave', () => {
            marqueeTrack.style.animationPlayState = 'running';
        });
    }

});
