var clockInterval;

function startClock() {
  alert("Clock Started");

  var clockTitle = document.getElementById("clock");

  clockInterval = setInterval(function ()  {
    var now = new Date();
    clockTitle.textContent = now.toLocaleTimeString();
  }, 1000);
}

document.getElementById("startBtn").onclick = startClock;

document.addEventListener("keydown", function(e) {
  if (e.altKey && e.key.toLowerCase() === 'a') {
    clearInterval(clockInterval);
    alert("Clock stopped");
  }
});

