import React, { useEffect, useState } from 'react';
import { ClockIcon, PlayIcon, StarIcon, TicketIcon } from './Icons.jsx';

export default function HeroSpotlight({ movies, onBookMovie, onOpenDetails, onWatchTrailer }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!movies.length) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % movies.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [movies.length]);

  const movie = movies[activeIndex];
  if (!movie) return null;

  return (
    <section className="container pt-4" aria-label="Featured movies">
      <div className="cb-hero">
        <img
          key={movie.id}
          src={movie.heroImage || movie.poster}
          alt={movie.title}
          className="cb-hero-bg"
        />
        <div className="cb-hero-overlay" />

        <div className="cb-hero-content">
          <div className="row align-items-end g-4">
            <div className="col-lg-8">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <span className="cb-hero-badge">Now In Theatres</span>
                <span className="badge rounded-pill text-bg-dark border border-secondary border-opacity-50 d-inline-flex align-items-center gap-1 px-3 py-2">
                  <span className="text-gold d-inline-flex">
                    <StarIcon size={13} />
                  </span>
                  {movie.rating.toFixed(1)}/10
                  <span className="text-muted-cb ms-1">({movie.votes})</span>
                </span>
                <span className="badge rounded-pill text-bg-dark border border-secondary border-opacity-50 px-3 py-2">
                  {movie.certificate}
                </span>
              </div>

              <h1 className="cb-hero-title mb-2">{movie.title}</h1>
              <p className="text-gold fw-semibold fs-6 mb-3">{movie.tagline}</p>
              <p className="text-light text-opacity-75 mb-4" style={{ maxWidth: '58ch' }}>
                {movie.synopsis}
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3 text-muted-cb small mb-4">
                <span className="d-inline-flex align-items-center gap-1">
                  <ClockIcon size={14} /> {movie.duration}
                </span>
                <span>•</span>
                <span>{movie.genres.join(' · ')}</span>
                <span>•</span>
                <span>{movie.languages.join(', ')}</span>
              </div>

              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-cb-primary d-inline-flex align-items-center gap-2 px-4 py-2"
                  onClick={() => onBookMovie(movie)}
                >
                  <TicketIcon size={18} /> Book Tickets
                </button>
                <button
                  type="button"
                  className="btn btn-cb-ghost d-inline-flex align-items-center gap-2 px-4 py-2"
                  onClick={() => onWatchTrailer(movie)}
                >
                  <PlayIcon size={16} /> Watch Trailer
                </button>
                <button
                  type="button"
                  className="btn btn-cb-ghost px-3 py-2"
                  onClick={() => onOpenDetails(movie)}
                >
                  More Info
                </button>
              </div>
            </div>

            <div className="col-lg-4 d-flex flex-column align-items-lg-end gap-3">
              <div className="d-flex align-items-center gap-2" role="tablist" aria-label="Featured slide controls">
                {movies.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show ${item.title}`}
                    className={`cb-hero-dot ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>
              <div className="small text-muted-cb text-lg-end">
                Spotlight {activeIndex + 1} of {movies.length} • {movie.formats.join(' / ')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
