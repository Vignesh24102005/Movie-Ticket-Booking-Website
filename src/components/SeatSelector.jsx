import React, { useMemo } from 'react';
import { SEAT_ROWS } from '../data/moviesData.js';
import {
  formatCurrency,
  getOccupiedSeats,
  getSeatTierInfo,
  getShowtimeKey,
  getTierPrice
} from '../utils/bookingUtils.js';

export default function SeatSelector({
  movie,
  cinema,
  selectedDate,
  selectedShow,
  selectedSeats,
  onChangeSeats,
  maxTickets,
  onChangeMaxTickets,
  bookings,
  onBack,
  onContinue,
  onNotify
}) {
  const showtimeKey = useMemo(
    () => getShowtimeKey(movie.id, cinema.id, selectedDate.id, selectedShow.time),
    [movie.id, cinema.id, selectedDate.id, selectedShow.time]
  );

  const occupiedSeats = useMemo(
    () => getOccupiedSeats(showtimeKey, selectedShow.occupancy, bookings),
    [showtimeKey, selectedShow.occupancy, bookings]
  );

  const vipPrice = getTierPrice(480, selectedShow.multiplier);
  const goldPrice = getTierPrice(320, selectedShow.multiplier);
  const silverPrice = getTierPrice(210, selectedShow.multiplier);

  const ticketSubtotal = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const handleSeatClick = (rowLetter, seatNumber) => {
    const seatId = `${rowLetter}${seatNumber}`;
    if (occupiedSeats.has(seatId)) return;

    const alreadySelected = selectedSeats.some((s) => s.id === seatId);
    if (alreadySelected) {
      onChangeSeats(selectedSeats.filter((s) => s.id !== seatId));
      return;
    }

    if (selectedSeats.length >= maxTickets) {
      onNotify(`You can select up to ${maxTickets} seat${maxTickets > 1 ? 's' : ''}. Increase the limit above to add more.`, 'error');
      return;
    }

    const tierInfo = getSeatTierInfo(rowLetter, selectedShow.multiplier);
    const next = [
      ...selectedSeats,
      { id: seatId, row: rowLetter, number: seatNumber, ...tierInfo }
    ].sort((a, b) => (a.row === b.row ? a.number - b.number : a.row.localeCompare(b.row)));

    onChangeSeats(next);
  };

  const handleMaxChange = (count) => {
    onChangeMaxTickets(count);
    if (selectedSeats.length > count) {
      onChangeSeats(selectedSeats.slice(0, count));
    }
  };

  const tierHeaders = [
    { beforeRow: 'A', label: 'VIP Recliner', price: vipPrice, colorClass: 'text-gold' },
    { beforeRow: 'C', label: 'Gold Prime', price: goldPrice, colorClass: 'text-info' },
    { beforeRow: 'G', label: 'Silver Classic', price: silverPrice, colorClass: 'text-muted-cb' }
  ];

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <div className="cb-panel p-3 p-md-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <h3 className="h5 fw-bold text-white mb-1">Select Your Seats</h3>
              <div className="small text-muted-cb">
                {cinema.name} • {selectedShow.screen} • {selectedShow.format} ({selectedShow.language})
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <label htmlFor="seatLimitSelect" className="small text-muted-cb mb-0">
                Tickets:
              </label>
              <select
                id="seatLimitSelect"
                className="form-select form-select-sm cb-select"
                style={{ width: 'auto' }}
                value={maxTickets}
                onChange={(e) => handleMaxChange(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Seat' : 'Seats'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Cinema Screen */}
          <div className="cb-screen-wrap">
            <div className="cb-screen-arc" />
            <div className="small text-uppercase text-muted-cb fw-semibold" style={{ letterSpacing: '0.2em', fontSize: '0.7rem' }}>
              All eyes this way — Screen
            </div>
          </div>

          {/* Seat Layout */}
          <div className="cb-seat-map-scroll">
            <div className="cb-seat-grid">
              {SEAT_ROWS.map((rowObj) => {
                const header = tierHeaders.find((h) => h.beforeRow === rowObj.row);
                return (
                  <React.Fragment key={rowObj.row}>
                    {header && (
                      <div className="w-100 d-flex justify-content-between align-items-center px-3 pt-2 pb-1 border-bottom border-secondary border-opacity-25">
                        <span className={`small fw-bold ${header.colorClass}`}>{header.label}</span>
                        <span className="small text-muted-cb">{formatCurrency(header.price)}</span>
                      </div>
                    )}
                    <div className="cb-seat-row">
                      <span className="cb-row-label">{rowObj.row}</span>
                      {rowObj.layout.map((num, idx) => {
                        if (num === null) {
                          return <span key={`${rowObj.row}-aisle-${idx}`} className="cb-seat-aisle" aria-hidden="true" />;
                        }
                        const seatId = `${rowObj.row}${num}`;
                        const isOccupied = occupiedSeats.has(seatId);
                        const isSelected = selectedSeats.some((s) => s.id === seatId);
                        return (
                          <button
                            key={seatId}
                            type="button"
                            disabled={isOccupied}
                            className={`cb-seat-btn tier-${rowObj.tier} ${isOccupied ? 'occupied' : ''} ${
                              isSelected ? 'selected' : ''
                            }`}
                            onClick={() => handleSeatClick(rowObj.row, num)}
                            title={
                              isOccupied
                                ? `${seatId} — Occupied`
                                : `${seatId} (${rowObj.tierLabel}) — ${formatCurrency(
                                    getTierPrice(rowObj.basePrice, selectedShow.multiplier)
                                  )}`
                            }
                            aria-label={`Seat ${seatId}, ${rowObj.tierLabel}, ${
                              isOccupied ? 'occupied' : isSelected ? 'selected' : 'available'
                            }`}
                          >
                            {num}
                          </button>
                        );
                      })}
                      <span className="cb-row-label">{rowObj.row}</span>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="d-flex flex-wrap justify-content-center gap-4 pt-3 mt-3 border-top border-secondary border-opacity-25 small text-muted-cb">
            <span className="d-inline-flex align-items-center gap-2">
              <span
                className="cb-legend-swatch"
                style={{ background: 'rgba(245, 185, 66, 0.12)', border: '1px solid rgba(245, 185, 66, 0.6)' }}
              />
              VIP ({formatCurrency(vipPrice)})
            </span>
            <span className="d-inline-flex align-items-center gap-2">
              <span
                className="cb-legend-swatch"
                style={{ background: 'rgba(56, 189, 248, 0.12)', border: '1px solid rgba(56, 189, 248, 0.55)' }}
              />
              Gold ({formatCurrency(goldPrice)})
            </span>
            <span className="d-inline-flex align-items-center gap-2">
              <span
                className="cb-legend-swatch"
                style={{ background: 'rgba(148, 163, 184, 0.12)', border: '1px solid rgba(148, 163, 184, 0.5)' }}
              />
              Silver ({formatCurrency(silverPrice)})
            </span>
            <span className="d-inline-flex align-items-center gap-2">
              <span
                className="cb-legend-swatch"
                style={{ background: '#22c55e', border: '1px solid #4ade80' }}
              />
              Selected
            </span>
            <span className="d-inline-flex align-items-center gap-2">
              <span
                className="cb-legend-swatch"
                style={{ background: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(255, 255, 255, 0.12)' }}
              />
              Booked
            </span>
          </div>
        </div>
      </div>

      {/* Live Sticky Summary */}
      <div className="col-lg-4">
        <div className="cb-panel p-4 position-sticky" style={{ top: '96px' }}>
          <div className="d-flex gap-3 pb-3 mb-3 border-bottom border-secondary border-opacity-25">
            <img
              src={movie.poster}
              alt={movie.title}
              className="rounded-3 object-fit-cover"
              style={{ width: '68px', height: '98px' }}
            />
            <div>
              <h4 className="h6 fw-bold text-white mb-1">{movie.title}</h4>
              <div className="small text-muted-cb">{movie.certificate} • {selectedShow.format} • {selectedShow.language}</div>
              <div className="small text-light mt-2">{selectedDate.fullLabel}</div>
              <div className="small text-gold fw-semibold">{selectedShow.time} • {cinema.name}</div>
            </div>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center small mb-2">
              <span className="text-muted-cb">Selected Seats</span>
              <span className="text-white fw-semibold">
                {selectedSeats.length} / {maxTickets}
              </span>
            </div>

            {selectedSeats.length === 0 ? (
              <div className="p-3 rounded-3 bg-dark bg-opacity-50 border border-secondary border-opacity-25 small text-muted-cb text-center">
                Tap any available seat on the map to reserve it.
              </div>
            ) : (
              <div className="d-flex flex-wrap gap-2">
                {selectedSeats.map((seat) => (
                  <button
                    key={seat.id}
                    type="button"
                    className="badge rounded-pill bg-success bg-opacity-25 border border-success border-opacity-50 text-light py-2 px-3"
                    onClick={() => onChangeSeats(selectedSeats.filter((s) => s.id !== seat.id))}
                    title="Click to remove seat"
                  >
                    {seat.id} ×
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-top border-secondary border-opacity-25 pt-3 mb-4">
            <div className="d-flex justify-content-between small text-muted-cb mb-2">
              <span>Tickets Subtotal</span>
              <span className="text-white fw-semibold">{formatCurrency(ticketSubtotal)}</span>
            </div>
            <div className="small text-soft-cb">
              Snacks, promo codes, and convenience fees are calculated in the next step.
            </div>
          </div>

          <div className="d-grid gap-2">
            <button
              type="button"
              className="btn btn-cb-primary py-2"
              disabled={selectedSeats.length === 0}
              onClick={onContinue}
            >
              Proceed to Snacks &amp; Checkout
            </button>
            <button type="button" className="btn btn-cb-ghost btn-sm" onClick={onBack}>
              Change Showtime
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
