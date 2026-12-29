import React, { useMemo, useState } from 'react';
import { CINEMAS } from '../data/moviesData.js';
import { getAvailabilityMeta, getNextSevenDays, getTierPrice } from '../utils/bookingUtils.js';
import { MapPinIcon, StarIcon } from './Icons.jsx';

export default function ShowtimeSelector({ movie, city, selectedDate, onSelectDate, onSelectShow }) {
  const days = useMemo(() => getNextSevenDays(), []);
  const [formatFilter, setFormatFilter] = useState('All');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [onlyCancellable, setOnlyCancellable] = useState(false);

  const availableFormats = useMemo(() => ['All', ...movie.formats], [movie.formats]);
  const availableLanguages = useMemo(() => ['All', ...movie.languages], [movie.languages]);

  const filteredCinemas = useMemo(() => {
    return CINEMAS.filter((cinema) => cinema.cities.includes(city))
      .filter((cinema) => (onlyCancellable ? cinema.cancellable : true))
      .map((cinema) => {
        const displayShows = cinema.shows
          .map((show, idx) => ({
            ...show,
            format: movie.formats.includes(show.format)
              ? show.format
              : movie.formats[idx % movie.formats.length],
            language: movie.languages.includes(show.language)
              ? show.language
              : movie.languages[idx % movie.languages.length]
          }))
          .filter((show) => {
            const matchesFormat = formatFilter === 'All' || show.format === formatFilter;
            const matchesLanguage = languageFilter === 'All' || show.language === languageFilter;
            return matchesFormat && matchesLanguage;
          });
        return { ...cinema, displayShows };
      })
      .filter((cinema) => cinema.displayShows.length > 0);
  }, [city, formatFilter, languageFilter, movie.formats, movie.languages, onlyCancellable]);

  return (
    <div>
      {/* Date Strip */}
      <div className="cb-panel p-3 p-md-4 mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
          <div>
            <h3 className="h6 fw-bold text-white mb-0">Choose Date</h3>
            <span className="small text-muted-cb">Showing theatres in {city}</span>
          </div>
          <div className="d-flex flex-wrap align-items-center gap-2 small text-muted-cb">
            <span className="d-inline-flex align-items-center gap-1">
              <span className="rounded-circle bg-success d-inline-block" style={{ width: '8px', height: '8px' }} />
              Available
            </span>
            <span className="d-inline-flex align-items-center gap-1">
              <span className="rounded-circle bg-warning d-inline-block" style={{ width: '8px', height: '8px' }} />
              Filling Fast
            </span>
            <span className="d-inline-flex align-items-center gap-1">
              <span className="rounded-circle bg-danger d-inline-block" style={{ width: '8px', height: '8px' }} />
              Almost Full
            </span>
          </div>
        </div>

        <div className="d-flex gap-2 overflow-auto pb-1">
          {days.map((day) => {
            const isActive = selectedDate?.id === day.id;
            return (
              <button
                key={day.id}
                type="button"
                className={`cb-date-card ${isActive ? 'active' : ''}`}
                onClick={() => onSelectDate(day)}
              >
                <div className="small fw-semibold" style={{ fontSize: '0.73rem' }}>
                  {day.dayName}
                </div>
                <div className="fs-5 fw-bold my-1">{day.dateNum}</div>
                <div style={{ fontSize: '0.72rem' }}>{day.month}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div className="d-flex flex-wrap align-items-center gap-2">
          <span className="small text-muted-cb me-1">Format:</span>
          {availableFormats.map((fmt) => (
            <button
              key={fmt}
              type="button"
              className={`cb-pill ${formatFilter === fmt ? 'active' : ''}`}
              onClick={() => setFormatFilter(fmt)}
            >
              {fmt}
            </button>
          ))}
        </div>

        <div className="d-flex flex-wrap align-items-center gap-3">
          <select
            className="form-select form-select-sm cb-select"
            style={{ width: 'auto' }}
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            aria-label="Filter showtimes by language"
          >
            {availableLanguages.map((lang) => (
              <option key={lang} value={lang}>
                {lang === 'All' ? 'All Languages' : lang}
              </option>
            ))}
          </select>

          <div className="form-check form-switch mb-0">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="cancellableSwitch"
              checked={onlyCancellable}
              onChange={(e) => setOnlyCancellable(e.target.checked)}
            />
            <label className="form-check-label small text-muted-cb" htmlFor="cancellableSwitch">
              Free cancellation
            </label>
          </div>
        </div>
      </div>

      {/* Cinema List */}
      <div className="d-flex flex-column gap-3">
        {filteredCinemas.length === 0 ? (
          <div className="cb-panel p-5 text-center">
            <h4 className="h5 text-white mb-2">No showtimes match your filters</h4>
            <p className="text-muted-cb small mb-3">Try resetting the format, language, or cancellation filter.</p>
            <button
              type="button"
              className="btn btn-cb-ghost btn-sm"
              onClick={() => {
                setFormatFilter('All');
                setLanguageFilter('All');
                setOnlyCancellable(false);
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredCinemas.map((cinema) => (
            <div key={cinema.id} className="cb-panel p-3 p-md-4">
              <div className="row g-3 align-items-center">
                <div className="col-lg-4">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <h4 className="h6 fw-bold text-white mb-0">{cinema.name}</h4>
                    <span className="badge text-bg-dark border border-warning border-opacity-25 text-gold d-inline-flex align-items-center gap-1">
                      <StarIcon size={10} /> {cinema.rating}
                    </span>
                  </div>
                  <div className="small text-muted-cb d-flex align-items-center gap-1 mb-2">
                    <MapPinIcon size={13} /> {cinema.area} • {cinema.distance}
                  </div>
                  <div className="d-flex flex-wrap gap-1">
                    {cinema.amenities.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="badge rounded-pill text-bg-secondary bg-opacity-25 text-light fw-normal"
                        style={{ fontSize: '0.7rem' }}
                      >
                        {item}
                      </span>
                    ))}
                    {cinema.cancellable && (
                      <span
                        className="badge rounded-pill bg-success bg-opacity-25 text-success fw-semibold"
                        style={{ fontSize: '0.7rem' }}
                      >
                        Cancellable
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-lg-8">
                  <div className="d-flex flex-wrap gap-2">
                    {cinema.displayShows.map((show) => {
                      const status = getAvailabilityMeta(show.occupancy);
                      const fromPrice = getTierPrice(210, show.multiplier);
                      return (
                        <button
                          key={`${cinema.id}-${show.time}-${show.screen}`}
                          type="button"
                          className={`cb-showtime-btn ${status.className}`}
                          onClick={() => onSelectShow(cinema, show)}
                          title={`${status.label} • From ₹${fromPrice}`}
                        >
                          <span className="fw-bold d-block" style={{ fontSize: '0.88rem' }}>
                            {show.time}
                          </span>
                          <span className="cb-show-sub">
                            {show.format} • {show.language}
                          </span>
                          <span className="cb-show-sub">From ₹{fromPrice}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
