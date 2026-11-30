/* Kai's Portfolio — shared behaviour for every page. */
(() => {
    /* Loading overlay (TOP only).
       Closes on window load + fonts, capped so a slow asset never blocks the page. */
    const loader = document.querySelector('.loader');
    if (loader && typeof loader.showModal === 'function') {
        loader.showModal();
        const close = () => loader.open && loader.close();
        const loaded = new Promise((resolve) => {
            if (document.readyState === 'complete') resolve();
            else window.addEventListener('load', resolve, { once: true });
        });
        Promise.race([
            Promise.all([loaded, document.fonts ? document.fonts.ready : null]),
            new Promise((resolve) => setTimeout(resolve, 4000)),
        ]).then(close);
        loader.addEventListener('cancel', (event) => event.preventDefault());
    }

    /* Marquee: duplicate each track once so the loop is seamless.
       The copy is hidden from assistive tech. */
    document.querySelectorAll('.marquee').forEach((marquee) => {
        const track = marquee.querySelector('.marquee__track');
        if (!track) return;
        const clone = track.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('img').forEach((img) => { img.alt = ''; });
        marquee.appendChild(clone);
    });

    /* Fade-up on scroll (the .js-reveal class is set early by js/head.js) */
    if (!document.documentElement.classList.contains('js-reveal')) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
})();
