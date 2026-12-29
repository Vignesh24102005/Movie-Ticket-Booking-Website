import React, { useEffect } from 'react';
import { BellIcon, CalendarIcon, ClockIcon, CloseIcon, PlayIcon, StarIcon, TicketIcon } from './Icons.jsx';

export default function MovieDetailsModal({
  movie,
  onClose,
  onBookMovie,
  onWatchTrailer,
  isReminded,
  onToggleReminder
}) {
  useEffect(() => {
    if (!movie) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [movie, onClose]);

  if (!movie) return null;

  const isUpcoming = movie.status === 'coming_soon';

  return (
    <div
      className="cb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="movieDetailsTitle"
      onClick={onClose}
    >
      <div className="cb-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="position-relative">
          <div className="row g-0">
            <div className="col-md-4 bg-dark">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-100 h-100 object-fit-cover"
                style={{ minHeight: '280px', maxHeight: '520px' }}
              />
            </div>

            <div className="col-md-8 p-4 p-md-4 d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
                <div>
                  <div className="d-flex flex-wrap gap-2 mb-2">
                    <span className="badge text-bg-warning text-dark d-inline-flex align-items-center gap-1">
                      <StarIcon size={12} /> {movie.rating.toFixed(1)}/10
                    </span>
                    <span className="badge text-bg-dark border border-secondary border-opacity-50">
                      {movie.certificate}
                    </span>
                    <span className="badge text-bg-dark border border-secondary border-opacity-50">
                      {isUpcoming ? 'Coming Soon' : 'Now Showing'}
                    </span>
                  </div>
                  <h2 id="movieDetailsTitle" className="h3 fw-bold text-white mb-1">
                    {movie.title}
                  </h2>
                  <p className="text-gold small fw-semibold mb-0">{movie.tagline}</p>
                </div>

                <button
                  type="button"
                  className="btn btn-sm btn-cb-ghost p-2"
                  onClick={onClose}
                  aria-label="Close details modal"
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              <div className="d-flex flex-wrap gap-3 small text-muted-cb my-3">
                <span className="d-inline-flex align-items-center gap-1">
                  <ClockIcon size={14} /> {movie.duration}
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <CalendarIcon size={14} /> {movie.releaseDate}
                </span>
                <span>•</span>
                <span>{movie.votes}</span>
              </div>

              <p className="text-light text-opacity-75 small mb-3" style={{ lineHeight: 1.65 }}>
                {movie.synopsis}
              </p>

              <div className="row g-3 small mb-3">
                <div className="col-sm-6">
                  <div className="text-soft-cb text-uppercase fw-semibold mb-1" style={{ fontSize: '0.72rem' }}>
                    Genres &amp; Formats
                  </div>
                  <div className="d-flex flex-wrap gap-1">
                    {movie.genres.map((g) => (
                      <span key={g} className="badge rounded-pill text-bg-secondary bg-opacity-25 text-light fw-normal">
                        {g}
                      </span>
                    ))}
                    {movie.formats.map((f) => (
                      <span key={f} className="badge rounded-pill bg-danger bg-opacity-25 text-light fw-semibold">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-soft-cb text-uppercase fw-semibold mb-1" style={{ fontSize: '0.72rem' }}>
                    Languages &amp; Director
                  </div>
                  <div className="text-light">{movie.languages.join(', ')}</div>
                  <div className="text-muted-cb">Directed by {movie.director}</div>
                </div>
              </div>

              <div className="mb-3">
                <div className="text-soft-cb text-uppercase fw-semibold mb-2" style={{ fontSize: '0.72rem' }}>
                  Featured Cast
                </div>
                <div className="row g-2">
                  {movie.cast.map((member) => (
                    <div className="col-6" key={member.name}>
                      <div className="p-2 rounded-3 bg-dark bg-opacity-50 border border-secondary border-opacity-25">
                        <div className="small fw-semibold text-white">{member.name}</div>
                        <div className="text-muted-cb" style={{ fontSize: '0.74rem' }}>
                          {member.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {movie.reviews.length > 0 && (
                <div className="mb-4">
                  <div className="text-soft-cb text-uppercase fw-semibold mb-2" style={{ fontSize: '0.72rem' }}>
                    Audience Reviews
                  </div>
                  <div className="d-flex flex-column gap-2">
                    {movie.reviews.map((rev) => (
                      <div
                        key={rev.author}
                        className="p-2 px-3 rounded-3 bg-dark bg-opacity-50 border border-secondary border-opacity-25"
                      >
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="small fw-semibold text-white">{rev.author}</span>
                          <span className="small text-gold fw-bold d-inline-flex align-items-center gap-1">
                            <StarIcon size={11} /> {rev.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="mb-0 small text-muted-cb">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-auto d-flex flex-wrap gap-2 pt-2 border-top border-secondary border-opacity-25">
                {isUpcoming ? (
                  <button
                    type="button"
                    className={`btn d-inline-flex align-items-center gap-2 ${
                      isReminded ? 'btn-cb-gold' : 'btn-cb-primary'
                    }`}
                    onClick={() => onToggleReminder(movie)}
                  >
                    <BellIcon size={16} filled={isReminded} />
                    {isReminded ? 'Reminder Set' : 'Notify Me On Release'}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-cb-primary d-inline-flex align-items-center gap-2 px-4"
                    onClick={() => {
                      onClose();
                      onBookMovie(movie);
                    }}
                  >
                    <TicketIcon size={17} /> Book Tickets
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-cb-ghost d-inline-flex align-items-center gap-2"
                  onClick={() => {
                    onClose();
                    onWatchTrailer(movie);
                  }}
                >
                  <PlayIcon size={15} /> Watch Trailer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
