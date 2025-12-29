const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
const btnText = document.getElementById('btnText');
const volumeSlider = document.getElementById('volumeSlider');

music.volume = 0.45;

musicBtn.addEventListener('click', function(e) {

    if (e.target === volumeSlider) return;

    if (music.paused) {
        music.play();
        musicIcon.textContent = '🔊';
        btnText.textContent = 'OF';
    } else {
        music.pause();
        musicIcon.textContent = '🔈';
        btnText.textContent = 'ON';
    }
});

volumeSlider.addEventListener('input', function(e) {
    e.stopPropagation();
    music.volume = this.value;
});