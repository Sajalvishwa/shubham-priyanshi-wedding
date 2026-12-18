(function () {
  const cfg = window.WEDDING_CONFIG || {};
  const src = cfg.music || "assets/audio/song.mp3";

  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = 0.4;
  audio.preload = "auto";

  const btn = document.createElement("button");
  btn.id = "musicToggle";
  btn.className = "music-toggle";
  btn.setAttribute("aria-label", "Background music play ya pause karo");
  btn.textContent = "♪ Play";
  document.body.appendChild(btn);

  let playing = false;

  function setState(isPlaying) {
    playing = isPlaying;
    btn.classList.toggle("playing", isPlaying);
    btn.textContent = isPlaying ? "❚❚ Pause" : "♪ Play";
  }

  btn.addEventListener("click", () => {
    if (playing) {
      audio.pause();
      setState(false);
    } else {
      audio
        .play()
        .then(() => setState(true))
        .catch((err) => console.warn("Music play nahi hua:", err));
    }
  });
})();
