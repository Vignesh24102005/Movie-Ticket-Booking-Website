import React from 'react';
import { FilmLogoIcon } from './Icons.jsx';

export default function Footer({ onNavigate }) {
  return (
    <footer className="cb-footer no-print mt-auto py-5">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <div className="cb-brand mb-2">
              <FilmLogoIcon size={26} />
              <span>
                Cine<span className="accent">Book</span>
              </span>
            </div>
            <p className="small text-muted-cb mb-3" style={{ maxWidth: '42ch' }}>
              A modern React JS movie ticket booking frontend built strictly with HTML, CSS, Bootstrap 5,
              JavaScript, and React JS. Browse releases, pick exact seats, add snacks, and manage digital e-tickets.
            </p>
            <div className="small text-soft-cb">
              Built with React JS • Bootstrap 5 • HTML5 • CSS3 • JavaScript
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <h3 className="h6 text-white fw-bold mb-3">Quick Links</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <button type="button" className="btn btn-link p-0 text-decoration-none text-muted-cb" onClick={() => onNavigate('home')}>
                  Now Showing Movies
                </button>
              </li>
              <li>
                <button type="button" className="btn btn-link p-0 text-decoration-none text-muted-cb" onClick={() => onNavigate('cinemas')}>
                  Partner Cinemas
                </button>
              </li>
              <li>
                <button type="button" className="btn btn-link p-0 text-decoration-none text-muted-cb" onClick={() => onNavigate('offers')}>
                  Offers &amp; Coupons
                </button>
              </li>
              <li>
                <button type="button" className="btn btn-link p-0 text-decoration-none text-muted-cb" onClick={() => onNavigate('bookings')}>
                  My Bookings
                </button>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-4">
            <h3 className="h6 text-white fw-bold mb-3">Demo Promo Codes</h3>
            <div className="d-flex flex-wrap gap-2 small">
              <span className="cb-coupon-code">FIRST100</span>
              <span className="cb-coupon-code">MOVIE20</span>
              <span className="cb-coupon-code">IMAX150</span>
              <span className="cb-coupon-code">SNACK50</span>
            </div>
            <p className="small text-soft-cb mt-3 mb-0">
              © 2026 CineBook Demo Application. Bookings persist locally in your browser.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
