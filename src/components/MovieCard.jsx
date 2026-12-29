import React from 'react';
import { BellIcon, CalendarIcon, ClockIcon, StarIcon, TicketIcon } from './Icons.jsx';

export default function MovieCard({
  movie,
  onBookMovie,
  onOpenDetails,
  isReminded,
  onToggleReminder
}) {
  const isUpcoming = movie.status === 'coming_soon';

  return (
    <article className="cb-movie-card">
      <div
        className="cb-poster-frame"
        onClick={() => onOpenDetails(movie)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetails(movie);
          }
        }}
        aria-label={`View details for ${movie.title}`}
      >
        <img src={movie.poster} alt={`${movie.title} poster`} loading="lazy" />
        <div className="cb-poster-gradient" />

        <span className="cb-cert-badge">{movie.certificate}</span>
        <span className="cb-rating-badge">
          <StarIcon size={12} /> {movie.rating.toFixed(1)}
        </span>

        <div className="cb-poster-footer">
          {movie.formats.map((format) => (
            <span className="cb-format-chip" key={format}>
              {format}
            </span>
          ))}
        </div>
      </div>

      <div className="p-3 d-flex flex-column flex-grow-1">
        <div className="mb-1">
          <h3 className="h6 fw-bold mb-1 text-white text-truncate" title={movie.title}>
            {movie.title}
          </h3>
          <div className="small text-muted-cb text-truncate">{movie.genres.join(' · ')}</div>
        </div>

        <div className="d-flex align-items-center justify-content-between small text-soft-cb my-2">
          <span className="d-inline-flex align-items-center gap-1">
            <ClockIcon size={13} /> {movie.duration}
          </span>
          <span className="d-inline-flex align-items-center gap-1">
            <CalendarIcon size={13} /> {movie.releaseDate}
          </span>
        </div>

        <div className="small text-muted-cb mb-3 text-truncate">{movie.languages.join(', ')}</div>

        <div className="mt-auto d-flex gap-2">
          {isUpcoming ? (
            <button
              type="button"
              className={`btn btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2 ${
                isReminded ? 'btn-cb-gold' : 'btn-cb-ghost'
              }`}
              onClick={() => onToggleReminder(movie)}
            >
              <BellIcon size={14} filled={isReminded} />
              {isReminded ? 'Reminder Set' : 'Notify Me'}
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-sm btn-cb-primary flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2"
              onClick={() => onBookMovie(movie)}
            >
              <TicketIcon size={15} /> Book Now
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm btn-cb-ghost px-3"
            onClick={() => onOpenDetails(movie)}
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}
