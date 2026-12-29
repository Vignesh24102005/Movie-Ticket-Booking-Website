import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MOVIES } from './data/moviesData.js';
import { readStorage, STORAGE_KEYS, writeStorage } from './utils/bookingUtils.js';
import Navbar from './components/Navbar.jsx';
import HeroSpotlight from './components/HeroSpotlight.jsx';
import MovieCard from './components/MovieCard.jsx';
import MovieDetailsModal from './components/MovieDetailsModal.jsx';
import TrailerModal from './components/TrailerModal.jsx';
import BookingWizard from './components/BookingWizard.jsx';
import TicketConfirmation from './components/TicketConfirmation.jsx';
import MyBookingsView from './components/MyBookingsView.jsx';
import OffersView from './components/OffersView.jsx';
import CinemasView from './components/CinemasView.jsx';
import Footer from './components/Footer.jsx';
import ToastStack from './components/ToastStack.jsx';
import { BellIcon, CalendarIcon, ClockIcon, PlayIcon, StarIcon, TagIcon } from './components/Icons.jsx';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [city, setCity] = useState(() => readStorage(STORAGE_KEYS.city, 'Chennai'));
  const [bookings, setBookings] = useState(() => readStorage(STORAGE_KEYS.bookings, []));
  const [reminders, setReminders] = useState(() => readStorage(STORAGE_KEYS.reminders, []));

  const [searchQuery, setSearchQuery] = useState('');
  const [catalogTab, setCatalogTab] = useState('now_showing');
  const [genreFilter, setGenreFilter] = useState('All');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [sortBy, setSortBy] = useState('rating');

  const [detailsMovie, setDetailsMovie] = useState(null);
  const [trailerMovie, setTrailerMovie] = useState(null);
  const [bookingMovie, setBookingMovie] = useState(null);
  const [latestBooking, setLatestBooking] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.city, city);
  }, [city]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.bookings, bookings);
  }, [bookings]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.reminders, reminders);
  }, [reminders]);

  const pushToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const featuredMovies = useMemo(
    () => MOVIES.filter((movie) => movie.status === 'now_showing' && movie.featured),
    []
  );

  const allGenres = useMemo(() => {
    const set = new Set();
    MOVIES.forEach((m) => m.genres.forEach((g) => set.add(g)));
    return ['All', ...Array.from(set)];
  }, []);

  const allLanguages = useMemo(() => {
    const set = new Set();
    MOVIES.forEach((m) => m.languages.forEach((l) => set.add(l)));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredMovies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MOVIES.filter((movie) => {
      if (catalogTab !== 'all' && movie.status !== catalogTab) return false;
      if (genreFilter !== 'All' && !movie.genres.includes(genreFilter)) return false;
      if (languageFilter !== 'All' && !movie.languages.includes(languageFilter)) return false;
      if (query) {
        const haystack = [
          movie.title,
          movie.genres.join(' '),
          movie.languages.join(' '),
          movie.director,
          movie.cast.map((c) => c.name).join(' ')
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'rating') return b.rating - a.rating;
      return new Date(b.releaseDate) - new Date(a.releaseDate);
    });
  }, [catalogTab, genreFilter, languageFilter, searchQuery, sortBy]);

  const upcomingSpotlight = useMemo(
    () => MOVIES.find((movie) => movie.status === 'coming_soon'),
    []
  );

  const activeBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === 'confirmed').length,
    [bookings]
  );

  const handleNavigate = (page) => {
    setActivePage(page);
    setBookingMovie(null);
    if (page !== 'confirmation') {
      setLatestBooking(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartBooking = (movie) => {
    if (movie.status !== 'now_showing') {
      pushToast(`${movie.title} releases on ${movie.releaseDate}. Set a reminder to get notified!`, 'info');
      return;
    }
    setBookingMovie(movie);
    setActivePage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setLatestBooking(newBooking);
    setBookingMovie(null);
    setActivePage('confirmation');
    pushToast(`Booking ${newBooking.id} confirmed! Enjoy the show.`, 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId ? { ...item, status: 'cancelled' } : item
      )
    );
    pushToast(`Booking ${bookingId} cancelled. Seats have been released.`, 'info');
  };

  const handleToggleReminder = (movie) => {
    const exists = reminders.includes(movie.id);
    if (exists) {
      setReminders((prev) => prev.filter((id) => id !== movie.id));
      pushToast(`Reminder removed for ${movie.title}.`, 'info');
    } else {
      setReminders((prev) => [...prev, movie.id]);
      pushToast(`Reminder set! We'll alert you when ${movie.title} opens.`, 'success');
    }
  };

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      pushToast(`Promo code ${code} copied! Apply it at checkout.`, 'success');
    } catch {
      pushToast(`Use promo code ${code} at checkout.`, 'info');
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        activePage={activePage === 'booking' || activePage === 'confirmation' ? 'home' : activePage}
        onNavigate={handleNavigate}
        city={city}
        onCityChange={(nextCity) => {
          setCity(nextCity);
          pushToast(`Location switched to ${nextCity}.`, 'info');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        bookingCount={activeBookingsCount}
      />

      <main className="flex-grow-1">
        {activePage === 'home' && (
          <>
            <HeroSpotlight
              movies={featuredMovies}
              onBookMovie={handleStartBooking}
              onOpenDetails={setDetailsMovie}
              onWatchTrailer={setTrailerMovie}
            />

            {/* Catalog Section */}
            <section className="container py-5" aria-label="Movie listings">
              <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
                <div>
                  <h2 className="h3 fw-bold text-white mb-1">
                    {catalogTab === 'now_showing'
                      ? `Now Showing in ${city}`
                      : catalogTab === 'coming_soon'
                      ? 'Coming Soon'
                      : 'All Movies'}
                  </h2>
                  <p className="small text-muted-cb mb-0">
                    Handpicked theatrical releases with Dolby Atmos, IMAX Laser, and interactive seat booking.
                  </p>
                </div>

                <div className="cb-tab-group" role="tablist" aria-label="Movie release status">
                  {[
                    { id: 'now_showing', label: 'Now Showing' },
                    { id: 'coming_soon', label: 'Coming Soon' },
                    { id: 'all', label: 'All' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={catalogTab === tab.id}
                      className={`cb-tab-btn ${catalogTab === tab.id ? 'active' : ''}`}
                      onClick={() => setCatalogTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter & Sort Bar */}
              <div className="cb-panel-soft p-3 mb-4">
                <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
                  <div className="d-flex gap-2 overflow-auto pb-1">
                    {allGenres.map((genre) => (
                      <button
                        key={genre}
                        type="button"
                        className={`cb-pill ${genreFilter === genre ? 'active' : ''}`}
                        onClick={() => setGenreFilter(genre)}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>

                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <select
                      className="form-select form-select-sm cb-select"
                      style={{ width: 'auto' }}
                      value={languageFilter}
                      onChange={(e) => setLanguageFilter(e.target.value)}
                      aria-label="Filter movies by language"
                    >
                      {allLanguages.map((lang) => (
                        <option key={lang} value={lang}>
                          {lang === 'All' ? 'All Languages' : lang}
                        </option>
                      ))}
                    </select>

                    <select
                      className="form-select form-select-sm cb-select"
                      style={{ width: 'auto' }}
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      aria-label="Sort movies"
                    >
                      <option value="rating">Top Rated</option>
                      <option value="latest">Latest Release</option>
                      <option value="title">Title (A–Z)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Movie Grid */}
              {filteredMovies.length === 0 ? (
                <div className="cb-panel p-5 text-center">
                  <h3 className="h5 text-white mb-2">No movies found</h3>
                  <p className="small text-muted-cb mb-3">
                    Try clearing your search or adjusting the genre and language filters.
                  </p>
                  <button
                    type="button"
                    className="btn btn-cb-ghost btn-sm"
                    onClick={() => {
                      setSearchQuery('');
                      setGenreFilter('All');
                      setLanguageFilter('All');
                      setCatalogTab('all');
                    }}
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="row g-4">
                  {filteredMovies.map((movie) => (
                    <div key={movie.id} className="col-sm-6 col-lg-4 col-xl-3">
                      <MovieCard
                        movie={movie}
                        onBookMovie={handleStartBooking}
                        onOpenDetails={setDetailsMovie}
                        isReminded={reminders.includes(movie.id)}
                        onToggleReminder={handleToggleReminder}
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Upcoming Spotlight Banner (only on Now Showing tab) */}
            {catalogTab === 'now_showing' && upcomingSpotlight && (
              <section className="container pb-5" aria-label="Upcoming release spotlight">
                <div className="cb-panel overflow-hidden">
                  <div className="row g-0 align-items-center">
                    <div className="col-md-4 col-lg-3 bg-dark">
                      <img
                        src={upcomingSpotlight.poster}
                        alt={upcomingSpotlight.title}
                        className="w-100 h-100 object-fit-cover"
                        style={{ minHeight: '280px', maxHeight: '360px' }}
                      />
                    </div>
                    <div className="col-md-8 col-lg-9 p-4 p-lg-5">
                      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                        <span className="cb-hero-badge">Coming Soon Spotlight</span>
                        <span className="badge text-bg-dark border border-secondary border-opacity-50 d-inline-flex align-items-center gap-1">
                          <CalendarIcon size={12} /> {upcomingSpotlight.releaseDate}
                        </span>
                        <span className="badge text-bg-dark border border-warning border-opacity-25 text-gold d-inline-flex align-items-center gap-1">
                          <StarIcon size={12} /> {upcomingSpotlight.rating.toFixed(1)} buzz
                        </span>
                      </div>
                      <h2 className="h2 fw-bold text-white mb-2">{upcomingSpotlight.title}</h2>
                      <p className="text-gold small fw-semibold mb-2">{upcomingSpotlight.tagline}</p>
                      <p className="text-light text-opacity-75 mb-3" style={{ maxWidth: '62ch' }}>
                        {upcomingSpotlight.synopsis}
                      </p>
                      <div className="d-flex flex-wrap gap-3 small text-muted-cb mb-4">
                        <span className="d-inline-flex align-items-center gap-1">
                          <ClockIcon size={14} /> {upcomingSpotlight.duration}
                        </span>
                        <span>•</span>
                        <span>{upcomingSpotlight.genres.join(' · ')}</span>
                        <span>•</span>
                        <span>{upcomingSpotlight.formats.join(' / ')}</span>
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          type="button"
                          className={`btn d-inline-flex align-items-center gap-2 px-4 ${
                            reminders.includes(upcomingSpotlight.id) ? 'btn-cb-gold' : 'btn-cb-primary'
                          }`}
                          onClick={() => handleToggleReminder(upcomingSpotlight)}
                        >
                          <BellIcon size={16} filled={reminders.includes(upcomingSpotlight.id)} />
                          {reminders.includes(upcomingSpotlight.id) ? 'Reminder Set' : 'Notify Me'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-cb-ghost d-inline-flex align-items-center gap-2"
                          onClick={() => setTrailerMovie(upcomingSpotlight)}
                        >
                          <PlayIcon size={15} /> Watch Trailer
                        </button>
                        <button
                          type="button"
                          className="btn btn-cb-ghost"
                          onClick={() => setDetailsMovie(upcomingSpotlight)}
                        >
                          More Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Promo Strip */}
            <section className="container pb-5">
              <div className="cb-panel p-4 p-md-5 d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
                <div>
                  <span className="badge rounded-pill bg-danger bg-opacity-25 text-danger mb-2 d-inline-flex align-items-center gap-1 px-3 py-2">
                    <TagIcon size={13} /> Weekend Cinema Savings
                  </span>
                  <h2 className="h4 fw-bold text-white mb-1">Save up to ₹250 on tickets &amp; popcorn combos</h2>
                  <p className="small text-muted-cb mb-0">
                    Use <span className="text-gold fw-bold">FIRST100</span> or{' '}
                    <span className="text-gold fw-bold">MOVIE20</span> right inside checkout.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-cb-gold px-4"
                  onClick={() => handleNavigate('offers')}
                >
                  View All Offers
                </button>
              </div>
            </section>
          </>
        )}

        {activePage === 'booking' && bookingMovie && (
          <BookingWizard
            movie={bookingMovie}
            city={city}
            bookings={bookings}
            onExit={() => handleNavigate('home')}
            onCompleteBooking={handleCompleteBooking}
            onNotify={pushToast}
          />
        )}

        {activePage === 'confirmation' && latestBooking && (
          <TicketConfirmation
            booking={latestBooking}
            onGoHome={() => handleNavigate('home')}
            onViewBookings={() => handleNavigate('bookings')}
          />
        )}

        {activePage === 'bookings' && (
          <MyBookingsView
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onExploreMovies={() => handleNavigate('home')}
          />
        )}

        {activePage === 'offers' && (
          <OffersView
            onCopyCode={handleCopyCode}
            onExploreMovies={() => handleNavigate('home')}
          />
        )}

        {activePage === 'cinemas' && (
          <CinemasView
            city={city}
            onPickCinema={() => handleNavigate('home')}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <MovieDetailsModal
        movie={detailsMovie}
        onClose={() => setDetailsMovie(null)}
        onBookMovie={handleStartBooking}
        onWatchTrailer={setTrailerMovie}
        isReminded={detailsMovie ? reminders.includes(detailsMovie.id) : false}
        onToggleReminder={handleToggleReminder}
      />

      <TrailerModal
        movie={trailerMovie}
        onClose={() => setTrailerMovie(null)}
        onBookMovie={handleStartBooking}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
