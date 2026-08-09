import { useEffect, useRef, useState } from 'react';

function formatTime(seconds) {
  if (!isFinite(seconds) || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${m}:${s}`;
}

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoadedMetadata = () => setDuration(audio.duration);
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      // If no real track has been added yet, this will fail silently —
      // that's expected until you add audio/track.mp3 (see comment below).
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  function handleSeek(e) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Number(e.target.value);
    setCurrentTime(Number(e.target.value));
  }

  return (
    <div className="music-player" aria-label="Music player">
      <div className="music-player-tab" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 18V5l12-2v13" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      </div>

      <div className="music-player-panel">
        {/* TODO: replace with real cover art at /public/images/album-cover.jpg */}
        <img className="music-cover" src="/images/album-cover.jpg" alt="" aria-hidden="true" />

        <div className="music-info">
          {/* TODO: replace with the real track title and artist name */}
          <span className="music-title">Track Title</span>
          <span className="music-artist">Artist Name</span>
          <div className="music-progress">
            <span className="music-time">{formatTime(currentTime)}</span>
            <input
              type="range"
              className="music-seek"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek"
            />
            <span className="music-time">{formatTime(duration)}</span>
          </div>
        </div>

        <button className="music-play-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      {/* TODO: add your mp3 file at /public/audio/track.mp3 — the player UI
          works right now, it just has nothing to play until that file exists */}
      <audio ref={audioRef} src="/audio/track.mp3" preload="none" />
    </div>
  );
}
