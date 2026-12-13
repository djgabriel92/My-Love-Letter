(() => {
  const audio = document.getElementById('background-music');
  const playButton = document.getElementById('play-button');
  const currentTime = document.getElementById('music-time');
  const duration = document.getElementById('music-duration');
  const progress = document.getElementById('progress-fill');
  const progressTrack = document.getElementById('progress-track');
  const status = document.getElementById('music-status');

  if (!audio || !playButton) return;

  let started = false;
  let gestureListenersAttached = false;

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const setPlayingState = (isPlaying) => {
    playButton.classList.toggle('is-playing', isPlaying);
    playButton.setAttribute('aria-pressed', String(isPlaying));
    playButton.setAttribute('aria-label', isPlaying ? 'Pause background music' : 'Play background music');
  };

  const setStatus = (message) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('is-visible', Boolean(message));
  };

  const removeGestureListeners = () => {
    document.removeEventListener('pointerdown', startFromFirstGesture, true);
    document.removeEventListener('keydown', startFromFirstGesture, true);
    gestureListenersAttached = false;
  };

  const startMusic = async () => {
    try {
      await audio.play();
      started = true;
      setPlayingState(true);
      setStatus('');
      removeGestureListeners();
      return true;
    } catch (error) {
      setPlayingState(false);
      if (error && error.name === 'NotAllowedError') {
        setStatus('Your browser blocked autoplay. Tap anywhere to hear the music.');
      } else {
        setStatus('The music could not start. Use the play button to try again.');
      }
      return false;
    }
  };

  function startFromFirstGesture(event) {
    // Let the dedicated player button handle its own click, avoiding a play-pause race.
    if (event.type === 'pointerdown' && playButton.contains(event.target)) return;
    if (event.type === 'keydown' && (event.target === playButton || event.key === 'Tab')) return;
    startMusic();
  }

  const attachGestureFallback = () => {
    if (gestureListenersAttached || started) return;
    document.addEventListener('pointerdown', startFromFirstGesture, true);
    document.addEventListener('keydown', startFromFirstGesture, true);
    gestureListenersAttached = true;
  };

  playButton.addEventListener('click', async () => {
    if (audio.paused) {
      await startMusic();
    } else {
      audio.pause();
      setPlayingState(false);
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    duration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('timeupdate', () => {
    currentTime.textContent = formatTime(audio.currentTime);
    const percent = Number.isFinite(audio.duration) && audio.duration > 0
      ? (audio.currentTime / audio.duration) * 100
      : 0;
    progress.style.width = `${percent}%`;
    progressTrack.setAttribute('aria-valuenow', String(Math.round(percent)));
  });

  audio.addEventListener('play', () => setPlayingState(true));
  audio.addEventListener('pause', () => setPlayingState(false));
  audio.addEventListener('error', () => {
    playButton.setAttribute('aria-label', 'Audio unavailable');
    playButton.disabled = true;
    setStatus('The audio file could not be loaded. Check that the assets folder was uploaded.');
  });

  // Try audible autoplay immediately. Browsers that allow it will begin playing on load.
  // If the browser blocks it, the first tap, click, or key press starts the soundtrack.
  audio.volume = 0.82;
  startMusic().then((didStart) => {
    if (!didStart) attachGestureFallback();
  });
})();
