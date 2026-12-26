const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

let seconds = 10;
let intervalId = null;

startBtn.addEventListener('click', () => {
  if (intervalId !== null || seconds <= 0) return;

  intervalId = setInterval(() => {
    seconds -= 1;

    if (seconds > 0) {
      timerEl.textContent = seconds;
    } else {
      timerEl.textContent = 'Время вышло!';
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
});

stopBtn.addEventListener('click', () => {
  clearInterval(intervalId);
  intervalId = null;
});

