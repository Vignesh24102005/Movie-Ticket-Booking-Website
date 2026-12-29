import React, { useEffect, useState } from 'react';
import { CloseIcon, PlayIcon, TicketIcon } from './Icons.jsx';

export default function TrailerModal({ movie, onClose, onBookMovie }) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    setPlaying(true);
    setProgress(12);
  }, [movie]);

  useEffect(() => {
    if (!movie || !playing) return undefined;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 350);
    return () => window.clearInterval(timer);
  }, [movie, playing]);

  useEffect(() => {
    if (!movie) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [movie, onClose]);

  if (!movie) return null;

  return (
    <div
      className="cb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${movie.title} trailer preview`}
      onClick={onClose}
    >
      <div className="cb-modal-dialog" style={{ maxWidth: '760px' }} onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-center p-3 px-4 border-bottom border-secondary border-opacity-25">
          <div>
            <h2 className="h5 fw-bold text-white mb-0">{movie.title} — Official Trailer</h2>
            <div className="small text-muted-cb">
              Interactive preview • {movie.trailerDuration} • {movie.formats.join(' / ')}
            </div>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-cb-ghost p-2"
            onClick={onClose}
            aria-label="Close trailer modal"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="position-relative" style={{ aspectRatio: '16 / 9', overflow: 'hidden' }}>
          <img
            src={movie.heroImage || movie.poster}
            alt={movie.title}
            className="w-100 h-100 object-fit-cover"
            style={{
              filter: playing ? 'brightness(0.82) saturate(1.12)' : 'brightness(0.55)',
              transform: playing ? 'scale(1.04)' : 'scale(1)',
              transition: 'transform 2.5s ease, filter 0.3s ease'
            }}
          />
          <div
            className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center p-4"
            style={{ background: 'radial-gradient(circle, rgba(8,10,15,0.18), rgba(8,10,15,0.72))' }}
          >
            <button
              type="button"
              className="btn rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
              style={{
                width: '72px',
                height: '72px',
                background: 'rgba(229, 57, 85, 0.92)',
                color: '#fff',
                boxShadow: '0 0 36px rgba(229, 57, 85, 0.5)'
              }}
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause trailer preview' : 'Play trailer preview'}
            >
              {playing ? (
                <span className="fw-bold fs-5">II</span>
              ) : (
                <PlayIcon size={28} />
              )}
            </button>
            <span className="badge text-bg-dark bg-opacity-75 border border-secondary border-opacity-50 px-3 py-2 mb-2">
              {playing ? 'Playing Theatrical Preview (Demo Mode)' : 'Preview Paused'}
            </span>
            <p className="small text-light text-opacity-75 mb-0" style={{ maxWidth: '48ch' }}>
              “{movie.tagline}”
            </p>
          </div>

          <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-dark bg-opacity-75">
            <div className="progress" style={{ height: '6px', background: 'rgba(255,255,255,0.18)' }}>
              <div
                className="progress-bar bg-warning"
                role="progressbar"
                style={{ width: `${progress}%` }}
                aria-valuenow={progress}
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>
          </div>
        </div>

        <div className="p-3 px-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div className="small text-muted-cb">
            Directed by <span className="text-white fw-semibold">{movie.director}</span>
          </div>
          {movie.status === 'now_showing' ? (
            <button
              type="button"
              className="btn btn-sm btn-cb-primary d-inline-flex align-items-center gap-2"
              onClick={() => {
                onClose();
                onBookMovie(movie);
              }}
            >
              <TicketIcon size={15} /> Book Tickets
            </button>
          ) : (
            <span className="badge text-bg-warning text-dark">Releases {movie.releaseDate}</span>
          )}
        </div>
      </div>
    </div>
  );
}
