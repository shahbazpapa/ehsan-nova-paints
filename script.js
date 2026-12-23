(function () {
    'use strict';

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Sticky navbar scroll state
    var navbar = document.querySelector('.navbar');
    if (navbar) {
        var onScrollNav = function () {
            navbar.classList.toggle('is-scrolled', window.scrollY > 40);
        };
        onScrollNav();
        window.addEventListener('scroll', onScrollNav, { passive: true });
    }

    // 2. Scroll-reveal animations using IntersectionObserver
    var revealTargets = [
        { selector: '.texture-header', delay: '' },
        { selector: '.marquee-row', stagger: true },
        { selector: '.contact-heading', delay: '' },
        { selector: '.contact-form .form-field', stagger: true },
        { selector: '.contact-submit', delay: 'reveal-delay-2' },
        { selector: '.luxury-footer', delay: '' }
    ];

    var allRevealElements = [];
    revealTargets.forEach(function (cfg) {
        var nodes = document.querySelectorAll(cfg.selector);
        nodes.forEach(function (el, index) {
            el.classList.add('reveal');
            if (cfg.stagger) {
                var d = (index % 3) + 1;
                el.classList.add('reveal-delay-' + d);
            } else if (cfg.delay) {
                el.classList.add(cfg.delay);
            }
            allRevealElements.push(el);
        });
    });

    if (prefersReduced || !('IntersectionObserver' in window)) {
        allRevealElements.forEach(function (el) {
            el.classList.add('is-visible');
        });
    } else {
        var observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        allRevealElements.forEach(function (el) {
            observer.observe(el);
        });
    }

    // 3. Subtle hero parallax on scroll (desktop & reduced-motion safe)
    var heroContent = document.querySelector('.hero-content');
    if (heroContent && !prefersReduced) {
        var ticking = false;
        window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(function () {
                var y = window.scrollY;
                if (y < window.innerHeight) {
                    heroContent.style.transform = 'translate3d(0,' + (y * 0.12).toFixed(1) + 'px,0)';
                    heroContent.style.opacity = String(Math.max(0.25, 1 - y / (window.innerHeight * 0.95)).toFixed(2));
                }
                ticking = false;
            });
        }, { passive: true });
    }
})();
