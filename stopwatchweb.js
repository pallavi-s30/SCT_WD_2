let seconds = 0;
  let timer = null;
  let isRunning = false;

  const display = document.getElementById('display');
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const stopBtn = document.getElementById('stopBtn');

  function updateDisplay() {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    display.textContent = 
      `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  startBtn.addEventListener('click', () => {
    if (!isRunning) {
      timer = setInterval(() => {
        seconds++;
        updateDisplay();
      }, 1000);
      isRunning = true;
    }
  });

  pauseBtn.addEventListener('click', () => {
    if (isRunning) {
      clearInterval(timer);
      isRunning = false;
    }
  });

  stopBtn.addEventListener('click', () => {
    clearInterval(timer);
    isRunning = false;
    seconds = 0;
    updateDisplay();
  });

  // Initialize display
  updateDisplay();





