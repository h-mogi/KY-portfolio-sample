/* Runs in <head> before first paint. */
(function (d) {
    /* Enable fade-up styles early so content doesn't flash before hiding. */
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
        d.documentElement.classList.add('js-reveal');
    }

    /* Adobe Fonts (widescreen) */
    var config = { kitId: 'vru0qgv', scriptTimeout: 3000, async: true },
        h = d.documentElement,
        t = setTimeout(function () { h.className = h.className.replace(/\bwf-loading\b/g, '') + ' wf-inactive'; }, config.scriptTimeout),
        tk = d.createElement('script'),
        f = false,
        s = d.getElementsByTagName('script')[0],
        a;
    h.className += ' wf-loading';
    tk.src = 'https://use.typekit.net/' + config.kitId + '.js';
    tk.async = true;
    tk.onload = tk.onreadystatechange = function () {
        a = this.readyState;
        if (f || (a && a !== 'complete' && a !== 'loaded')) return;
        f = true;
        clearTimeout(t);
        try { Typekit.load(config); } catch (e) {}
    };
    s.parentNode.insertBefore(tk, s);
})(document);
