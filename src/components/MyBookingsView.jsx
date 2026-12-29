import React, { useState } from 'react';
import { formatCurrency } from '../utils/bookingUtils.js';
import { CloseIcon, PrinterIcon, TicketIcon } from './Icons.jsx';
import { DigitalTicketCard } from './TicketConfirmation.jsx';

export default function MyBookingsView({ bookings, onCancelBooking, onExploreMovies }) {
  const [filter, setFilter] = useState('all');
  const [ticketModalBooking, setTicketModalBooking] = useState(null);

  const visibleBookings = bookings.filter((b) => {
    if (filter === 'confirmed') return b.status === 'confirmed';
    if (filter === 'cancelled') return b.status === 'cancelled';
    return true;
  });

  return (
    <section className="container py-4 pb-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="h2 fw-bold text-white mb-1">My Bookings</h1>
          <p className="text-muted-cb mb-0">
            Access your saved digital tickets, print receipts, or cancel a reservation to release seats.
          </p>
        </div>

        <div className="cb-tab-group">
          {[
            { id: 'all', label: `All (${bookings.length})` },
            { id: 'confirmed', label: 'Confirmed' },
            { id: 'cancelled', label: 'Cancelled' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`cb-tab-btn ${filter === tab.id ? 'active' : ''}`}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {visibleBookings.length === 0 ? (
        <div className="cb-panel p-5 text-center">
          <div className="text-gold mb-3">
            <TicketIcon size={38} />
          </div>
          <h2 className="h5 text-white mb-2">
            {bookings.length === 0 ? 'No movie tickets booked yet' : 'No bookings in this filter'}
          </h2>
          <p className="text-muted-cb small mb-4">
            Pick a movie, choose your favorite seats, and your digital e-ticket will appear here automatically.
          </p>
          <button type="button" className="btn btn-cb-primary px-4" onClick={onExploreMovies}>
            Browse Now Showing
          </button>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {visibleBookings.map((booking) => (
            <div key={booking.id} className="cb-panel p-3 p-md-4">
              <div className="row g-3 align-items-center">
                <div className="col-sm-2 col-lg-1">
                  <img
                    src={booking.moviePoster}
                    alt={booking.movieTitle}
                    className="rounded-3 object-fit-cover w-100"
                    style={{ maxHeight: '104px' }}
                  />
                </div>
                <div className="col-sm-10 col-lg-7">
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                    <span className="font-monospace small text-gold fw-bold">{booking.id}</span>
                    <span
                      className={`badge rounded-pill ${
                        booking.status === 'cancelled'
                          ? 'bg-danger bg-opacity-25 text-danger'
                          : 'bg-success bg-opacity-25 text-success'
                      }`}
                    >
                      {booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}
                    </span>
                    <span className="badge text-bg-dark border border-secondary border-opacity-50">
                      {booking.format} • {booking.language}
                    </span>
                  </div>
                  <h3 className="h5 fw-bold text-white mb-1">{booking.movieTitle}</h3>
                  <div className="small text-muted-cb mb-1">
                    {booking.cinemaName} • {booking.screen} • {booking.city}
                  </div>
                  <div className="small text-light">
                    {booking.dateLabel} at <span className="text-gold fw-semibold">{booking.showTime}</span> • Seats:{' '}
                    <span className="fw-semibold">{booking.seats.map((s) => s.id).join(', ')}</span>
                  </div>
                </div>
                <div className="col-lg-4 d-flex flex-wrap flex-lg-column align-items-lg-end justify-content-between gap-2">
                  <div className="fs-5 fw-bold text-gold">{formatCurrency(booking.grandTotal)}</div>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-cb-gold"
                      onClick={() => setTicketModalBooking(booking)}
                    >
                      View E-Ticket
                    </button>
                    {booking.status === 'confirmed' && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger rounded-3"
                        onClick={() => onCancelBooking(booking.id)}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {ticketModalBooking && (
        <div
          className="cb-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Digital ticket modal"
          onClick={() => setTicketModalBooking(null)}
        >
          <div
            className="cb-modal-dialog p-3 p-md-4"
            style={{ maxWidth: '790px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-3 no-print">
              <h2 className="h5 fw-bold text-white mb-0">Digital E-Ticket</h2>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-cb-primary d-inline-flex align-items-center gap-1"
                  onClick={() => window.print()}
                >
                  <PrinterIcon size={15} /> Print
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-cb-ghost p-2"
                  onClick={() => setTicketModalBooking(null)}
                  aria-label="Close e-ticket modal"
                >
                  <CloseIcon size={17} />
                </button>
              </div>
            </div>
            <DigitalTicketCard booking={ticketModalBooking} />
          </div>
        </div>
      )}
    </section>
  );
}
