var audios = [
      { name: "3azra2eel", source: "/HTML 5 day1/task2/audio/3azra2eel (Room Version).mp3", image: "/HTML 5 day1/task2/audio/download.jpg" },
      { name: "Reda", source: "/HTML 5 day1/task2/audio/Reda-Abyusif-MaTb3aa.Com.mp3", image: "/HTML 5 day1/task2/audio/artworks-eBruFgxjVvlL9RvH-9jk3Uw-t240x240.jpg" },
      { name: "Ma3lesh.Ana.Toht", source: "/HTML 5 day1/task2/audio/Ma3lesh.Ana.Toht-Abyusif-MaTb3aa.Com.mp3", image: "/HTML 5 day1/task2/audio/download (2).jpg" }
    ];

    var currentIndex = 0;
    var title = document.getElementById("title");
    var cover = document.getElementById("cover");
    var audio = document.getElementById("audio");
    var progress = document.getElementById("progress");
    var volume = document.getElementById("volume");
    var playPause = document.getElementById("playPause");
    var next = document.getElementById("next");
    var prev = document.getElementById("prev");
    var muteBtn = document.getElementById("muteBtn");
    //   console.log(title);
    //   console.log(audio);
      
    function loadAudio(index) {
      var track = audios[index];
      title.textContent = track.name;
      cover.style.backgroundImage = "url('" + track.image + "')";
      audio.src = track.source;
      audio.load();
      if (!audio.paused) {
        audio.play();
      }
    }

    function togglePlayPause() {
      if (audio.paused) {
        audio.play();
        playPause.className = "fas fa-pause";
      } else {
        audio.pause();
        playPause.className = "fas fa-play";
      }
    }
    playPause.addEventListener("click", togglePlayPause);
    next.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % audios.length;
  loadAudio(currentIndex);
  audio.play();
  playPause.className = "fas fa-pause";
  });
 prev.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + audios.length) % audios.length;
  loadAudio(currentIndex);
  audio.play();
  playPause.className = "fas fa-pause";
   });
   audio.addEventListener("timeupdate", function () {
  progress.value = (audio.currentTime / audio.duration) * 100;
  });

    progress.addEventListener("input", function () {
  audio.currentTime = (progress.value / 100) * audio.duration;
  });

volume.addEventListener("input", function () {
  audio.volume = volume.value / 100;
  });
  muteBtn.addEventListener("click", function () {
  audio.muted = !audio.muted;
  muteBtn.className = audio.muted ? "fas fa-volume-mute" : "fas fa-volume-up";
  });
  stopBtn.addEventListener("click", function () {
  audio.pause();
  audio.currentTime = 0;
  playPause.className = "fas fa-play";
  });
 document.addEventListener("keydown", function(event) {
  if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") return;
    
    
  switch (event.code) {
    case "Space":
      event.preventDefault();
      if (audio.paused) {
        audio.play();
        playPause.className = "fas fa-pause";
      } else {
        audio.pause();
        playPause.className = "fas fa-play";
      }
      break;

    case "ArrowRight":
      currentIndex = (currentIndex + 1) % audios.length;
      loadAudio(currentIndex);
      audio.play();
      playPause.className = "fas fa-pause";
      break;

    case "ArrowLeft":
      currentIndex = (currentIndex - 1 + audios.length) % audios.length;
      loadAudio(currentIndex);
      audio.play();
      playPause.className = "fas fa-pause";
      break;
  }
});


    
    loadAudio(currentIndex);
    audio.volume = 0.5;