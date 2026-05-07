let timer;
let startTime;
let elapsedTime = 0;
let isRunning = false;

const display = document.getElementById('display');
const startStopBtn = document.getElementById('start-stop-btn');
const lapResetBtn = document.getElementById('lap-reset-btn');
const lapsList = document.getElementById('laps-list');

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    const centiseconds = Math.floor((ms % 1000) / 10).toString().padStart(2, '0');
    return `${minutes}:${seconds}:${centiseconds}`;
}

function updateTime() {
    const now = Date.now();
    display.textContent = formatTime(now - startTime + elapsedTime);
}

startStopBtn.addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        startTime = Date.now();
        timer = setInterval(updateTime, 10);
        startStopBtn.textContent = 'Stop';
        startStopBtn.classList.add('running');
        lapResetBtn.textContent = 'Lap';
    } else {
        isRunning = false;
        elapsedTime += Date.now() - startTime;
        clearInterval(timer);
        startStopBtn.textContent = 'Start';
        startStopBtn.classList.remove('running');
        lapResetBtn.textContent = 'Reset';
    }
});

lapResetBtn.addEventListener('click', () => {
    if (isRunning) {
        const li = document.createElement('li');
        li.className = 'lap-item';
        const lapTime = formatTime(Date.now() - startTime + elapsedTime);
        li.innerHTML = `<span>Lap ${lapsList.children.length + 1}</span> <span>${lapTime}</span>`;
        lapsList.prepend(li);
    } else {
        elapsedTime = 0;
        display.textContent = '00:00:00';
        lapsList.innerHTML = '';
        lapResetBtn.textContent = 'Lap';
    }
});