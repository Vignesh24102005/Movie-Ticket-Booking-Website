import React, { useEffect, useState } from 'react';
import { CITIES } from '../data/moviesData.js';
import { FilmLogoIcon, MapPinIcon, SearchIcon, TicketIcon } from './Icons.jsx';

export default function Navbar({
  activePage,
  onNavigate,
  city,
  onCityChange,
  searchQuery,
  onSearchChange,
  bookingCount
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Movies' },
    { id: 'cinemas', label: 'Cinemas' },
    { id: 'offers', label: 'Offers' },
    { id: 'bookings', label: 'My Bookings', badge: bookingCount }
  ];

  return (
    <header className={`cb-navbar no-print ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar navbar-expand-lg py-2 py-lg-3" aria-label="Main navigation">
        <div className="container">
          <button
            type="button"
            className="cb-brand me-lg-4"
            onClick={() => handleNav('home')}
            aria-label="CineBook Home"
          >
            <FilmLogoIcon size={28} />
            <span>
              Cine<span className="accent">Book</span>
            </span>
          </button>

          <button
            type="button"
            className="navbar-toggler border border-secondary border-opacity-25 text-light px-2 py-1"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-controls="cbNavbarCollapse"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }} />
          </button>

          <div
            className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
            id="cbNavbarCollapse"
          >
            <ul className="navbar-nav me-auto my-3 my-lg-0 gap-1">
              {navItems.map((item) => (
                <li className="nav-item" key={item.id}>
                  <button
                    type="button"
                    className={`cb-nav-link d-inline-flex align-items-center gap-2 ${
                      activePage === item.id ? 'active' : ''
                    }`}
                    onClick={() => handleNav(item.id)}
                  >
                    {item.id === 'bookings' && <TicketIcon size={15} />}
                    <span>{item.label}</span>
                    {item.badge > 0 && (
                      <span className="badge rounded-pill bg-danger text-white">{item.badge}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 pb-2 pb-lg-0">
              <div className="cb-search-wrap">
                <span className="cb-search-icon">
                  <SearchIcon size={16} />
                </span>
                <input
                  type="search"
                  className="cb-search-input"
                  placeholder="Search movies, genres, cast..."
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    if (activePage !== 'home') onNavigate('home');
                  }}
                  aria-label="Search movies"
                />
              </div>

              <div className="d-flex align-items-center gap-2 ps-2 pe-1 rounded-3 border border-secondary border-opacity-25 bg-dark bg-opacity-50">
                <span className="text-gold d-inline-flex align-items-center">
                  <MapPinIcon size={15} />
                </span>
                <select
                  className="form-select form-select-sm cb-select border-0 bg-transparent pe-4 py-2"
                  value={city}
                  onChange={(e) => onCityChange(e.target.value)}
                  aria-label="Select city"
                >
                  {CITIES.map((cityName) => (
                    <option key={cityName} value={cityName}>
                      {cityName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
