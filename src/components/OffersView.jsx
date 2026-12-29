import React from 'react';
import { OFFERS } from '../data/moviesData.js';
import { CopyIcon, TagIcon } from './Icons.jsx';

export default function OffersView({ onCopyCode, onExploreMovies }) {
  return (
    <section className="container py-4 pb-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="h2 fw-bold text-white mb-1">Offers &amp; Promo Codes</h1>
          <p className="text-muted-cb mb-0">
            Copy any coupon code below and apply it at checkout for instant ticket and snack discounts.
          </p>
        </div>
        <button type="button" className="btn btn-cb-primary" onClick={onExploreMovies}>
          Book a Movie Now
        </button>
      </div>

      <div className="row g-4">
        {OFFERS.map((offer) => (
          <div key={offer.code} className="col-md-6">
            <div className="cb-offer-card d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="badge rounded-pill bg-danger bg-opacity-25 text-danger fw-semibold px-3 py-2 d-inline-flex align-items-center gap-1">
                  <TagIcon size={13} /> {offer.badge}
                </span>
                <span className="small text-muted-cb">{offer.validTill}</span>
              </div>

              <h2 className="h5 fw-bold text-white mb-2">{offer.title}</h2>
              <p className="small text-muted-cb mb-4">{offer.description}</p>

              <div className="mt-auto d-flex flex-wrap justify-content-between align-items-center gap-2 pt-3 border-top border-secondary border-opacity-25">
                <span className="cb-coupon-code">{offer.code}</span>
                <button
                  type="button"
                  className="btn btn-sm btn-cb-gold d-inline-flex align-items-center gap-2"
                  onClick={() => onCopyCode(offer.code)}
                >
                  <CopyIcon size={14} /> Copy Code
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
