(function () {
    const $ = id => document.getElementById(id);
    const win = $('window');
    const screens = [...document.querySelectorAll('.screen')];
    const stepDots = [...document.querySelectorAll('#steps i')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;

    function goTo(n) {
        current = n;
        screens.forEach((s, i) => s.classList.toggle('active', i === n));
        stepDots.forEach((d, i) => d.classList.toggle('on', i <= n));
        const titles = ['BirthdayOS.exe', 'Loading.exe', 'Cake.exe', 'Lottery.exe', 'Gift.exe'];
        $('winTitle').textContent = titles[n];
        if (n === 1) startLoading();
        if (n === 2) buildCandles();
        if (n === 3) setupScratch();
        if (n === 4) finale();
    }

    // Floating background emojis
    const bg = document.querySelector('.bg-emojis');
    ['🎂', '🎈', '🎉', '🧋', '💅', '🐸', '🎁', '🍰'].forEach((e, i) => {
        const s = document.createElement('span');
        s.textContent = e;
        s.style.left = (i * 12.5 + Math.random() * 6) + '%';
        s.style.animationDuration = (12 + Math.random() * 10) + 's';
        s.style.animationDelay = (-Math.random() * 14) + 's';
        bg.appendChild(s);
    });

    // ---- Step 0: the "No" button runs away from the pointer/finger
    const btnNo = $('btnNo'), btnYes = $('btnYes'), dodgeMsg = $('dodgeMsg');
    const dodgeLines = [
        'Ủa nhấn không được hả? 🤔',
        'Nút "Không" đang bận, vui lòng gọi lại sau.',
        'Hệ thống không chấp nhận câu trả lời này.',
        'Cố thêm xíu nữa là được... đùa thôi 😏',
        'Thôi bấm "Đúng rồi" đi, bạn là Anh Thư mà!'
    ];
    let dodges = 0;
    function flee(e) {
        if (e) e.preventDefault();
        const pad = 12;
        const w = btnNo.offsetWidth, h = btnNo.offsetHeight;
        btnNo.classList.add('fleeing');
        btnNo.style.left = pad + Math.random() * (window.innerWidth - w - pad * 2) + 'px';
        btnNo.style.top = pad + Math.random() * (window.innerHeight - h - pad * 2) + 'px';
        dodgeMsg.textContent = dodgeLines[Math.min(dodges, dodgeLines.length - 1)];
        dodges++;
        if (dodges >= 5) { btnNo.textContent = 'Thôi 😭'; }
    }
    btnNo.addEventListener('pointerenter', flee);
    btnNo.addEventListener('pointerdown', flee);
    btnNo.addEventListener('click', flee);
    btnYes.addEventListener('click', () => { burst(60); goTo(1); });

    // ---- Step 1: loading sticks at 99% until the button is spammed
    const messages = [
        'Đang kết nối với vũ trụ...',
        'Đang hỏi ý kiến mẹ Anh Thư...',
        'Đang tìm bánh kem trong tủ lạnh...',
        'Đang đếm xem năm nay bạn già thêm bao nhiêu...',
        'Đang cài đặt nụ cười...'
    ];
    let loadTimer, taps;
    function startLoading() {
        clearInterval(loadTimer);
        let p = 0; taps = 0;
        const fill = $('barFill'), text = $('barText'), msg = $('loadMsg'), boost = $('btnBoost');
        boost.hidden = true; boost.classList.remove('pulse');
        $('loadEmoji').textContent = '⏳';
        fill.style.width = '0%'; text.textContent = '0%';
        loadTimer = setInterval(() => {
            p = Math.min(99, p + 3);
            fill.style.width = p + '%'; text.textContent = p + '%';
            msg.textContent = messages[Math.min(Math.floor(p / 22), messages.length - 1)];
            if (p >= 99) {
                clearInterval(loadTimer);
                $('loadEmoji').textContent = '🐌';
                msg.textContent = 'Kẹt ở 99% rồi... Nhà mạng 4 chữ hả má!';
                boost.hidden = false; boost.classList.add('pulse');
            }
        }, 90);
    }
    $('btnBoost').addEventListener('click', () => {
        taps++;
        const left = 10 - taps;
        const fill = $('barFill'), text = $('barText'), msg = $('loadMsg');
        $('btnBoost').textContent = left > 0 ? `🚀 Thêm ${left} lần nữa!` : '🚀';
        if (left <= 0) {
            fill.style.width = '100%'; text.textContent = '100% 🎉';
            msg.textContent = 'Xong rồi! Giỏi quá!';
            $('btnBoost').disabled = true;
            burst(40);
            setTimeout(() => { $('btnBoost').disabled = false; $('btnBoost').textContent = '🚀 Bấm liên tục để tăng tốc!'; goTo(2); }, 900);
        }
    });

    // ---- Step 2: trick candles (some relight once)
    function buildCandles() {
        const wrap = $('candles');
        wrap.innerHTML = '';
        const total = 5, trick = new Set([1, 3]);
        let out = 0, tricked = new Set();
        $('candleMsg').textContent = 'Chạm từng cây nến để thổi tắt. (Nghe nói có cây hơi cứng đầu.)';
        for (let i = 0; i < total; i++) {
            const c = document.createElement('div');
            c.className = 'candle';
            c.innerHTML = '<div class="flame"></div>';
            c.addEventListener('click', () => {
                if (c.classList.contains('out')) return;
                c.classList.add('out');
                if (trick.has(i) && !tricked.has(i)) {
                    tricked.add(i);
                    $('candleMsg').textContent = 'Ơ nến tự cháy lại kìa, kỳ vậy ta? 🔥';
                    setTimeout(() => c.classList.remove('out'), 700);
                    return;
                }
                out++;
                $('candleMsg').textContent = `Còn ${total - out} cây nến...`;
                if (out === total) {
                    $('candleMsg').textContent = 'Tắt hết rồi! Ước nhanh đi, ước 3 điều nhưng đừng nói ra!';
                    burst(120);
                    setTimeout(() => goTo(3), 1800);
                }
            });
            wrap.appendChild(c);
        }
    }

    // ---- Step 3: scratch card
    let scratchReady = false, finished = false, scratchWidth, scratchHeight;
    function setupScratch() {
        const box = $('scratch'), cv = $('scratchCanvas'), ctx = cv.getContext('2d', { willReadFrequently: true });
        box.classList.remove('done');
        const dpr = window.devicePixelRatio || 1;
        scratchWidth = cv.clientWidth; scratchHeight = cv.clientHeight;
        cv.width = scratchWidth * dpr; cv.height = scratchHeight * dpr;
        ctx.setTransform(cv.width / scratchWidth, 0, 0, cv.height / scratchHeight, 0, 0);
        const g = ctx.createLinearGradient(0, 0, scratchWidth, scratchHeight);
        g.addColorStop(0, '#c9ced6'); g.addColorStop(0.5, '#eef0f4'); g.addColorStop(1, '#aab0bb');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = g; ctx.fillRect(0, 0, scratchWidth, scratchHeight);
        ctx.fillStyle = '#6b7280';
        ctx.font = '800 22px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('👆 CÀO VÀO ĐÂY 👆', scratchWidth / 2, scratchHeight / 2);
        ctx.globalCompositeOperation = 'destination-out';
        $('scratchMsg').textContent = 'Cào được 0%';
        finished = false;
        if (scratchReady) return;
        scratchReady = true;

        let drawing = false, last = null;
        const pos = e => {
            const r = cv.getBoundingClientRect();
            return { x: (e.clientX - r.left) * scratchWidth / r.width, y: (e.clientY - r.top) * scratchHeight / r.height };
        };
        function scratchTo(p) {
            ctx.lineWidth = 36; ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
            last = p;
        }
        function percent() {
            const w = cv.width, h = cv.height;
            const d = ctx.getImageData(0, 0, w, h).data;
            let cleared = 0, n = 0;
            for (let i = 3; i < d.length; i += 4 * 40) { n++; if (d[i] === 0) cleared++; }
            return cleared / n;
        }
        cv.addEventListener('pointerdown', e => { drawing = true; last = pos(e); scratchTo(last); cv.setPointerCapture(e.pointerId); });
        cv.addEventListener('pointermove', e => {
            if (!drawing || finished) return;
            scratchTo(pos(e));
            const pct = Math.round(percent() * 100);
            $('scratchMsg').textContent = `Cào được ${pct}%`;
            if (pct >= 55) {
                finished = true;
                $('scratch').classList.add('done');
                $('scratchMsg').textContent = 'Trúng giải! 🎉 Đọc kỹ rồi hẵng đi tiếp nha.';
                burst(100);
                showNext();
            }
        });
        ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, () => drawing = false));
    }
    function showNext() {
        const b = document.createElement('button');
        b.className = 'btn btn-yes';
        b.textContent = 'Đọc xong rồi, tiếp tục ➜';
        b.addEventListener('click', () => { b.remove(); finished = false; goTo(4); });
        screens[3].appendChild(b);
    }

    // ---- Step 4: finale with "belated" stamp and a gift that is a joke
    function finale() {
        const today = new Date();
        const bday = new Date(today.getFullYear(), 9, 22);
        const days = Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - bday) / 86400000);
        const stamp = $('belated');
        if (days === 0) stamp.textContent = 'ĐÚNG NGÀY SINH NHẬT 🎉';
        else if (days > 0) stamp.textContent = `GỬI TRỄ ${days} NGÀY 🙏`;
        else stamp.textContent = `CÒN ${-days} NGÀY NỮA LÀ SINH NHẬT`;
        $('giftResult').hidden = true; $('btnReplay').hidden = true; $('btnGift').hidden = false;
        burst(80);
    }
    const giftLines = [
        '🎁 Đang gửi quà...',
        '⚠️ Lỗi 404: Quà không nằm trên internet.',
        '💌 Quà thật là 1 ly trà sữa full topping, hẹn gặp ngoài đời để nhận nha. Không được từ chối!'
    ];
    let giftStep = 0;
    $('btnGift').addEventListener('click', () => {
        const r = $('giftResult');
        r.hidden = false;
        r.textContent = giftLines[giftStep];
        win.classList.remove('shake'); void win.offsetWidth; win.classList.add('shake');
        giftStep++;
        if (giftStep >= giftLines.length) {
            $('btnGift').hidden = true;
            $('btnReplay').hidden = false;
            burst(200);
            giftStep = 0;
        }
    });
    $('btnReplay').addEventListener('click', () => {
        btnNo.classList.remove('fleeing'); btnNo.style.left = btnNo.style.top = ''; btnNo.textContent = 'Không 🙄';
        dodges = 0; dodgeMsg.textContent = 'Chọn thật thà nha, hệ thống đang nhìn.';
        screens[3].querySelector('.btn-yes')?.remove();
        goTo(0);
    });

    // ---- Confetti
    const cv = $('confetti'), cx = cv.getContext('2d');
    let pieces = [], running = false;
    function size() { cv.width = window.innerWidth * (window.devicePixelRatio || 1); cv.height = window.innerHeight * (window.devicePixelRatio || 1); cx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0); }
    window.addEventListener('resize', size); size();
    const colors = ['#ff5fa2', '#ffe14d', '#3fd5ff', '#7dff9a', '#b46bff', '#ff9f1c'];
    function burst(n) {
        if (reduce) return;
        for (let i = 0; i < n; i++) {
            pieces.push({
                x: window.innerWidth / 2 + (Math.random() - 0.5) * 120,
                y: window.innerHeight * 0.55,
                vx: (Math.random() - 0.5) * 16,
                vy: -Math.random() * 16 - 4,
                r: Math.random() * 6 + 4,
                a: Math.random() * 6,
                va: (Math.random() - 0.5) * 0.4,
                c: colors[(Math.random() * colors.length) | 0],
                life: 0
            });
        }
        if (!running) { running = true; requestAnimationFrame(loop); }
    }
    function loop() {
        cx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        pieces = pieces.filter(p => p.y < window.innerHeight + 20 && p.life < 240);
        for (const p of pieces) {
            p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va; p.life++;
            cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a);
            cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
            cx.restore();
        }
        if (pieces.length) requestAnimationFrame(loop); else running = false;
    }
})();
