import React, { useMemo } from 'react';
import { formatCurrency, generateQrMatrix } from '../utils/bookingUtils.js';
import { CheckCircleIcon, DownloadIcon, PrinterIcon, TicketIcon } from './Icons.jsx';

export function TicketQrCode({ value, size = 120 }) {
  const matrix = useMemo(() => generateQrMatrix(value, 15), [value]);
  const cellSize = size / matrix.length;

  return (
    <div className="bg-white p-2 rounded-3 d-inline-block shadow-sm">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={`Ticket QR code for ${value}`}>
        <rect width={size} height={size} fill="#ffffff" />
        {matrix.map((row, r) =>
          row.map((filled, c) =>
            filled ? (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize + 0.3}
                height={cellSize + 0.3}
                fill="#0b0d14"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
}

export function DigitalTicketCard({ booking }) {
  return (
    <div className="cb-ticket mx-auto" style={{ maxWidth: '720px' }}>
      <div className="p-4">
        <div className="row g-3 align-items-center">
          <div className="col-sm-3 col-md-2">
            <img
              src={booking.moviePoster}
              alt={booking.movieTitle}
              className="rounded-3 object-fit-cover w-100"
              style={{ maxHeight: '140px' }}
            />
          </div>
          <div className="col-sm-9 col-md-7">
            <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
              <span
                className={`badge rounded-pill ${
                  booking.status === 'cancelled'
                    ? 'bg-danger bg-opacity-25 text-danger'
                    : 'bg-success bg-opacity-25 text-success'
                }`}
              >
                {booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed M-Ticket'}
              </span>
              <span className="badge text-bg-dark border border-secondary border-opacity-50">
                {booking.format} • {booking.language}
              </span>
            </div>
            <h3 className="h4 fw-bold text-white mb-1">{booking.movieTitle}</h3>
            <div className="small text-light">{booking.cinemaName}</div>
            <div className="small text-muted-cb">{booking.cinemaArea}, {booking.city}</div>
          </div>
          <div className="col-md-3 text-md-end">
            <div className="small text-soft-cb text-uppercase" style={{ fontSize: '0.7rem' }}>
              Booking ID
            </div>
            <div className="fw-bold text-gold font-monospace fs-5">{booking.id}</div>
            <div className="small text-muted-cb mt-1">{booking.screen}</div>
          </div>
        </div>
      </div>

      <div className="cb-ticket-tear" />

      <div className="p-4">
        <div className="row g-4 align-items-center">
          <div className="col-md-8">
            <div className="row g-3 small">
              <div className="col-6">
                <div className="text-soft-cb text-uppercase" style={{ fontSize: '0.7rem' }}>
                  Date &amp; Time
                </div>
                <div className="fw-semibold text-white">{booking.dateLabel}</div>
                <div className="text-gold fw-bold">{booking.showTime}</div>
              </div>
              <div className="col-6">
                <div className="text-soft-cb text-uppercase" style={{ fontSize: '0.7rem' }}>
                  Seats ({booking.seats.length})
                </div>
                <div className="fw-bold text-white fs-6">
                  {booking.seats.map((s) => s.id).join(', ')}
                </div>
                <div className="text-muted-cb">
                  {[...new Set(booking.seats.map((s) => s.tierLabel))].join(', ')}
                </div>
              </div>
              <div className="col-6">
                <div className="text-soft-cb text-uppercase" style={{ fontSize: '0.7rem' }}>
                  Booked By
                </div>
                <div className="text-white fw-semibold">{booking.customerName}</div>
                <div className="text-muted-cb text-truncate">{booking.customerEmail}</div>
              </div>
              <div className="col-6">
                <div className="text-soft-cb text-uppercase" style={{ fontSize: '0.7rem' }}>
                  Amount Paid ({booking.paymentMethod})
                </div>
                <div className="text-gold fw-bold fs-6">{formatCurrency(booking.grandTotal)}</div>
                {booking.discount > 0 && (
                  <div className="text-success">Saved {formatCurrency(booking.discount)} ({booking.promoCode})</div>
                )}
              </div>
            </div>

            {booking.snacks && booking.snacks.length > 0 && (
              <div className="mt-3 pt-3 border-top border-secondary border-opacity-25 small">
                <span className="text-soft-cb text-uppercase me-2" style={{ fontSize: '0.7rem' }}>
                  Snacks:
                </span>
                <span className="text-light">
                  {booking.snacks.map((s) => `${s.qty}× ${s.name}`).join(' · ')}
                </span>
              </div>
            )}
          </div>

          <div className="col-md-4 text-center">
            <TicketQrCode value={booking.id} size={118} />
            <div className="small text-muted-cb mt-2" style={{ fontSize: '0.72rem' }}>
              Show this QR code at the cinema entrance
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TicketConfirmation({ booking, onGoHome, onViewBookings }) {
  const handleDownloadSummary = () => {
    const lines = [
      'CINEBOOK — DIGITAL MOVIE TICKET',
      '================================',
      `Booking ID : ${booking.id}`,
      `Status     : ${booking.status.toUpperCase()}`,
      `Movie      : ${booking.movieTitle} (${booking.format} | ${booking.language})`,
      `Cinema     : ${booking.cinemaName}, ${booking.cinemaArea}, ${booking.city}`,
      `Screen     : ${booking.screen}`,
      `Date       : ${booking.dateLabel}`,
      `Showtime   : ${booking.showTime}`,
      `Seats      : ${booking.seats.map((s) => s.id).join(', ')}`,
      booking.snacks?.length
        ? `Snacks     : ${booking.snacks.map((s) => `${s.qty}x ${s.name}`).join(', ')}`
        : 'Snacks     : None',
      `Customer   : ${booking.customerName} (${booking.customerEmail})`,
      `Total Paid : ${formatCurrency(booking.grandTotal)} via ${booking.paymentMethod}`,
      '================================',
      'Please arrive 15 minutes before showtime.'
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CineBook-${booking.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-4 no-print">
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
          style={{
            width: '68px',
            height: '68px',
            background: 'rgba(34, 197, 94, 0.16)',
            color: '#4ade80',
            border: '1px solid rgba(34, 197, 94, 0.4)'
          }}
        >
          <CheckCircleIcon size={34} />
        </div>
        <h1 className="h2 fw-bold text-white mb-2">Booking Confirmed!</h1>
        <p className="text-muted-cb mb-0">
          Your seats are reserved and your digital ticket is saved under <span className="text-white">My Bookings</span>.
        </p>
      </div>

      <DigitalTicketCard booking={booking} />

      <div className="d-flex flex-wrap justify-content-center gap-2 mt-4 no-print">
        <button
          type="button"
          className="btn btn-cb-primary d-inline-flex align-items-center gap-2"
          onClick={() => window.print()}
        >
          <PrinterIcon size={16} /> Print Ticket
        </button>
        <button
          type="button"
          className="btn btn-cb-gold d-inline-flex align-items-center gap-2"
          onClick={handleDownloadSummary}
        >
          <DownloadIcon size={16} /> Download Ticket
        </button>
        <button
          type="button"
          className="btn btn-cb-ghost d-inline-flex align-items-center gap-2"
          onClick={onViewBookings}
        >
          <TicketIcon size={16} /> My Bookings
        </button>
        <button type="button" className="btn btn-cb-ghost" onClick={onGoHome}>
          Browse More Movies
        </button>
      </div>
    </div>
  );
}
