(function () {
    // Countdown to 00:00 on 25/12 of the current year; shows the "arrived" state afterwards
    const now0 = new Date();
    const target = new Date(now0.getFullYear(), 11, 25, 0, 0, 0);

    const panel = document.querySelector('.countdown-panel');
    const label = document.getElementById('countdownLabel');
    const els = {
        d: document.getElementById('cdDays'),
        h: document.getElementById('cdHours'),
        m: document.getElementById('cdMins'),
        s: document.getElementById('cdSecs'),
    };
    const pad = n => String(n).padStart(2, '0');

    function tick() {
        const diff = target - new Date();
        if (diff <= 0) {
            panel.classList.add('arrived');
            label.textContent = 'Giáng sinh vui vẻ, em yêu! 🎄';
            return false;
        }
        const total = Math.floor(diff / 1000);
        els.d.textContent = Math.floor(total / 86400);
        els.h.textContent = pad(Math.floor(total % 86400 / 3600));
        els.m.textContent = pad(Math.floor(total % 3600 / 60));
        els.s.textContent = pad(total % 60);
        return true;
    }
    if (tick()) {
        const timer = setInterval(() => { if (!tick()) clearInterval(timer); }, 1000);
    }

    // Envelope
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const hint = document.getElementById('hint');
    envelope.addEventListener('click', () => {
        if (envelope.classList.contains('open')) return;
        envelope.classList.add('open');
        envelope.setAttribute('aria-expanded', 'true');
        hint.classList.add('hidden');
        // Let the flap open, fade the envelope out, then reveal the letter in its place
        setTimeout(() => envelope.classList.add('gone'), 1100);
        setTimeout(() => {
            envelope.hidden = true;
            letter.classList.add('show');
            letter.setAttribute('aria-hidden', 'false');
        }, 1600);
    });

    // Snowfall
    const canvas = document.getElementById('snow');
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, flakes = [];

    function resize() {
        const dpr = window.devicePixelRatio || 1;
        w = window.innerWidth; h = window.innerHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(140, Math.floor(w * h / 9000));
        flakes = Array.from({ length: count }, () => newFlake(true));
    }
    function newFlake(anywhere) {
        return {
            x: Math.random() * w,
            y: anywhere ? Math.random() * h : -10,
            r: Math.random() * 2.8 + 0.8,
            vy: Math.random() * 0.9 + 0.4,
            drift: Math.random() * Math.PI * 2,
        };
    }
    function frame() {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        for (const f of flakes) {
            f.y += f.vy;
            f.drift += 0.02;
            f.x += Math.sin(f.drift) * 0.5;
            if (f.y > h + 10) Object.assign(f, newFlake(false));
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
        }
        if (!reduce) requestAnimationFrame(frame);
    }
    window.addEventListener('resize', resize);
    resize();
    frame();
})();
