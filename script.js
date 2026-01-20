let [seconds, minutes, hours] = [0, 0, 0];
let timer = document.getElementById("timer");
const img = document.getElementById("mainImg");
let displayWatch = null;
let isRunning = false;


function stopWatch() {
  seconds++;
  if (seconds == 60) {
    seconds = 0;
    minutes++;
    if (minutes == 60) {
      minutes = 0;
      hours++;
    }
  }

  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;

  timer.innerHTML = `${h}:${m}:${s}`;
}
function watchStart() {
  if (displayWatch !== null) {
    clearInterval(displayWatch);
  }
  img.src = "images/pause.png";
  displayWatch = setInterval(stopWatch, 1000);
}

function watchStop() {
    clearInterval(displayWatch);
    img.src = "images/start.png";
}
function watchReset() {
  clearInterval(displayWatch);
  [seconds, minutes, hours] = [0, 0, 0];
  img.src = "images/start.png";
  timer.innerHTML = "00:00:00";
}

function watchToggle() {
  if (!isRunning) {
    watchStart();
    isRunning = true;
  } else {
    watchStop();
    isRunning = false;
  }
}