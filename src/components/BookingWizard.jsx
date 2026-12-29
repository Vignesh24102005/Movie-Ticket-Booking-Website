import React, { useMemo, useState } from 'react';
import { generateBookingId, getNextSevenDays, getShowtimeKey } from '../utils/bookingUtils.js';
import { ArrowLeftIcon, StarIcon } from './Icons.jsx';
import ShowtimeSelector from './ShowtimeSelector.jsx';
import SeatSelector from './SeatSelector.jsx';
import SnacksCheckout from './SnacksCheckout.jsx';

export default function BookingWizard({
  movie,
  city,
  bookings,
  onExit,
  onCompleteBooking,
  onNotify
}) {
  const days = useMemo(() => getNextSevenDays(), []);
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(days[0]);
  const [selectedCinema, setSelectedCinema] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null);
  const [maxTickets, setMaxTickets] = useState(4);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [snackCart, setSnackCart] = useState({});

  const steps = [
    { num: 1, label: 'Showtime' },
    { num: 2, label: 'Seats' },
    { num: 3, label: 'Snacks & Pay' }
  ];

  const handleSelectShow = (cinema, show) => {
    setSelectedCinema(cinema);
    setSelectedShow(show);
    setSelectedSeats([]);
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateSnackQty = (snackId, nextQty) => {
    setSnackCart((prev) => {
      const updated = { ...prev };
      if (nextQty <= 0) {
        delete updated[snackId];
      } else {
        updated[snackId] = Math.min(nextQty, 10);
      }
      return updated;
    });
  };

  const handleConfirmBooking = (checkoutData) => {
    const showtimeKey = getShowtimeKey(movie.id, selectedCinema.id, selectedDate.id, selectedShow.time);
    const newBooking = {
      id: generateBookingId(),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      showtimeKey,
      movieId: movie.id,
      movieTitle: movie.title,
      moviePoster: movie.poster,
      certificate: movie.certificate,
      cinemaId: selectedCinema.id,
      cinemaName: selectedCinema.name,
      cinemaArea: selectedCinema.area,
      city,
      screen: selectedShow.screen,
      format: selectedShow.format,
      language: selectedShow.language,
      dateId: selectedDate.id,
      dateLabel: selectedDate.fullLabel,
      showTime: selectedShow.time,
      seats: selectedSeats,
      ...checkoutData
    };

    onCompleteBooking(newBooking);
  };

  return (
    <section className="container py-4 pb-5">
      {/* Header Banner */}
      <div className="cb-panel p-3 p-md-4 mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className="btn btn-sm btn-cb-ghost d-inline-flex align-items-center gap-1 px-3"
              onClick={onExit}
            >
              <ArrowLeftIcon size={15} /> Back
            </button>
            <div className="d-flex align-items-center gap-3">
              <img
                src={movie.poster}
                alt={movie.title}
                className="rounded-3 object-fit-cover d-none d-sm-block"
                style={{ width: '48px', height: '68px' }}
              />
              <div>
                <h1 className="h4 fw-bold text-white mb-1">{movie.title}</h1>
                <div className="d-flex flex-wrap align-items-center gap-2 small text-muted-cb">
                  <span className="text-gold fw-semibold d-inline-flex align-items-center gap-1">
                    <StarIcon size={12} /> {movie.rating.toFixed(1)}
                  </span>
                  <span>•</span>
                  <span>{movie.certificate}</span>
                  <span>•</span>
                  <span>{movie.duration}</span>
                  <span>•</span>
                  <span>{movie.genres.join(', ')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stepper */}
          <div className="cb-stepper" aria-label="Booking steps">
            {steps.map((item) => (
              <div
                key={item.num}
                className={`cb-step ${step === item.num ? 'active' : ''} ${step > item.num ? 'done' : ''}`}
              >
                <span className="cb-step-num">{step > item.num ? '✓' : item.num}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {step === 1 && (
        <ShowtimeSelector
          movie={movie}
          city={city}
          selectedDate={selectedDate}
          onSelectDate={(day) => {
            setSelectedDate(day);
            setSelectedSeats([]);
          }}
          onSelectShow={handleSelectShow}
        />
      )}

      {step === 2 && selectedCinema && selectedShow && (
        <SeatSelector
          movie={movie}
          cinema={selectedCinema}
          selectedDate={selectedDate}
          selectedShow={selectedShow}
          selectedSeats={selectedSeats}
          onChangeSeats={setSelectedSeats}
          maxTickets={maxTickets}
          onChangeMaxTickets={setMaxTickets}
          bookings={bookings}
          onBack={() => setStep(1)}
          onContinue={() => {
            setStep(3);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNotify={onNotify}
        />
      )}

      {step === 3 && selectedCinema && selectedShow && (
        <SnacksCheckout
          movie={movie}
          cinema={selectedCinema}
          selectedDate={selectedDate}
          selectedShow={selectedShow}
          selectedSeats={selectedSeats}
          snackCart={snackCart}
          onUpdateSnackQty={handleUpdateSnackQty}
          onBack={() => {
            setStep(2);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onConfirmBooking={handleConfirmBooking}
        />
      )}
    </section>
  );
}
