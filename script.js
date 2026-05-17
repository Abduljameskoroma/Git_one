const display = document.getElementById('display');
const startButton = document.getElementById('start');
const pauseButton = document.getElementById('pause');
const resetButton = document.getElementById('reset');
let timerInterval;
let elapsedTime = 5 * 60 * 1000; // Start from 5 minutes in milliseconds
let isRunning = false;
function updateDisplay(time) {
   const minutes = Math.floor(time / (60 * 1000)).toString().padStart(2, '0');
   const seconds = Math.floor((time % (60 * 1000)) / 1000).toString().padStart(2, '0');
   const milliseconds = Math.floor((time % 1000) / 10).toString().padStart(2, '0');
   display.textContent = `${minutes}:${seconds}:${milliseconds}`;
}
function startTimer() {
   if (!isRunning) {
       const startTime = Date.now() - elapsedTime;
       timerInterval = setInterval(() => {
           elapsedTime = Date.now() - startTime;
           updateDisplay(elapsedTime);
       }, 10);
       isRunning = true;
       startButton.disabled = true; // Disable start button while running
       pauseButton.disabled = false; // Enable pause button
   }
}
function pauseTimer() {
   clearInterval(timerInterval);
   isRunning = false;
   startButton.disabled = false; // Enable start button
}
function resetTimer() {
   clearInterval(timerInterval);
   elapsedTime = 5 * 60 * 1000; // Reset to initial time (5 minutes)
   updateDisplay(elapsedTime);
   isRunning = false;
   startButton.disabled = false; // Enable start button
}
startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
resetButton.addEventListener('click', resetTimer);
// Initialize display with starting time
updateDisplay(elapsedTime);