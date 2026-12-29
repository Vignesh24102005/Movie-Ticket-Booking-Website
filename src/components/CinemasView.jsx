import React, { useState } from 'react';
import { CINEMAS } from '../data/moviesData.js';
import { MapPinIcon, StarIcon } from './Icons.jsx';

export default function CinemasView({ city, onPickCinema }) {
  const [amenityFilter, setAmenityFilter] = useState('All');
  const amenities = ['All', 'IMAX Laser', 'Dolby Atmos', 'Recliner Seats', 'Valet Parking'];

  const filtered = CINEMAS.filter(
    (c) => amenityFilter === 'All' || c.amenities.includes(amenityFilter)
  );

  return (
    <section className="container py-4 pb-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="h2 fw-bold text-white mb-1">Partner Cinemas in {city}</h1>
          <p className="text-muted-cb mb-0">
            Explore premium projection halls, sound systems, and luxury lounge seating near you.
          </p>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {amenities.map((item) => (
          <button
            key={item}
            type="button"
            className={`cb-pill ${amenityFilter === item ? 'active' : ''}`}
            onClick={() => setAmenityFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="row g-4">
        {filtered.map((cinema) => (
          <div key={cinema.id} className="col-md-6">
            <div className="cb-panel p-4 h-100 d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <div>
                  <h2 className="h5 fw-bold text-white mb-1">{cinema.name}</h2>
                  <div className="small text-muted-cb d-inline-flex align-items-center gap-1">
                    <MapPinIcon size={14} /> {cinema.area}, {city} • {cinema.distance}
                  </div>
                </div>
                <span className="badge text-bg-dark border border-warning border-opacity-50 text-gold d-inline-flex align-items-center gap-1 px-2 py-2">
                  <StarIcon size={12} /> {cinema.rating}
                </span>
              </div>

              <div className="d-flex flex-wrap gap-2 my-3">
                <span className="badge rounded-pill bg-primary bg-opacity-25 text-info">
                  {cinema.screens} Screens
                </span>
                <span className="badge rounded-pill bg-secondary bg-opacity-25 text-light">
                  {cinema.shows.length} Daily Show Slots
                </span>
                {cinema.cancellable && (
                  <span className="badge rounded-pill bg-success bg-opacity-25 text-success">
                    Free Cancellation
                  </span>
                )}
              </div>

              <div className="d-flex flex-wrap gap-2 mb-4">
                {cinema.amenities.map((item) => (
                  <span
                    key={item}
                    className="badge rounded-pill text-bg-dark border border-secondary border-opacity-25 text-muted-cb fw-normal px-3 py-2"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto">
                <button
                  type="button"
                  className="btn btn-cb-primary btn-sm px-4"
                  onClick={onPickCinema}
                >
                  Browse Movies &amp; Showtimes
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
