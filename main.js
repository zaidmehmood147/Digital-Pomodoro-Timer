const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
let timeLeft = 1500; 
let timerId = null;  
function updateDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60; 
  display.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}
startBtn.addEventListener('click', () => {
  if (timerId !== null) return; 
  timerId = setInterval(() => {
    timeLeft--;      
    updateDisplay();    
    if (timeLeft === 0) {
      clearInterval(timerId);
      alert("Time is up!");//
    }
  }, 1000);
});
pauseBtn.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null; 
});
resetBtn.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
  timeLeft = 1500;
  updateDisplay();
});

