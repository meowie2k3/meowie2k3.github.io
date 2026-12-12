(function () {
    const audio = document.getElementById('musicAudio');
    const button = document.getElementById('musicButton');
    const action = button.querySelector('.music-action');
    const hint = document.getElementById('musicHint');
    const note = document.querySelector('.love-note');
    let hasPlayed = !audio.paused;

    function updatePlaying(playing) {
        button.setAttribute('aria-pressed', String(playing));
        action.textContent = playing ? 'Tạm dừng' : 'Phát nhạc';
        hint.textContent = playing ? 'Bài hát dành cho em ♡' : 'Nhấn để phát nhạc nhé. ♡';
    }

    function playMusic() {
        audio.play().catch(error => {
            if (error.name === 'AbortError') return;
            hint.textContent = error.name === 'NotAllowedError'
                ? 'Nhấn nút phát để nghe nhạc nhé. ♡'
                : 'Không thể phát nhạc. Em có thể nghe trên YouTube bên dưới.';
        });
    }

    audio.addEventListener('playing', () => {
        hasPlayed = true;
        updatePlaying(true);
    });
    audio.addEventListener('pause', () => updatePlaying(false));
    audio.addEventListener('ended', () => updatePlaying(false));
    function showLoadError() {
        hint.textContent = 'Không thể tải bài hát. Em có thể nghe trên YouTube bên dưới.';
    }
    audio.addEventListener('error', showLoadError);
    button.addEventListener('click', () => {
        if (audio.paused) playMusic();
        else audio.pause();
    });
    note.querySelector('summary').addEventListener('click', () => {
        if (!note.open && audio.paused && !hasPlayed) playMusic();
    });

    audio.controls = false;
    button.hidden = false;
    updatePlaying(!audio.paused);
    if (audio.error) showLoadError();
})();
