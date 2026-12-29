import React, { useMemo, useState } from 'react';
import { OFFERS, SNACKS } from '../data/moviesData.js';
import { calculateDiscount, calculateFees, formatCurrency } from '../utils/bookingUtils.js';
import { CheckCircleIcon, PopcornIcon, TagIcon } from './Icons.jsx';

export default function SnacksCheckout({
  movie,
  cinema,
  selectedDate,
  selectedShow,
  selectedSeats,
  snackCart,
  onUpdateSnackQty,
  onBack,
  onConfirmBooking
}) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoError, setPromoError] = useState('');
  const [snackCategory, setSnackCategory] = useState('All');

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [upiId, setUpiId] = useState('guest@upi');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [formErrors, setFormErrors] = useState({});

  const ticketSubtotal = useMemo(
    () => selectedSeats.reduce((sum, s) => sum + s.price, 0),
    [selectedSeats]
  );

  const selectedSnacks = useMemo(
    () =>
      SNACKS.filter((item) => (snackCart[item.id] || 0) > 0).map((item) => ({
        ...item,
        qty: snackCart[item.id],
        lineTotal: item.price * snackCart[item.id]
      })),
    [snackCart]
  );

  const snackSubtotal = useMemo(
    () => selectedSnacks.reduce((sum, item) => sum + item.lineTotal, 0),
    [selectedSnacks]
  );

  const promoResult = useMemo(
    () => calculateDiscount(appliedPromo, ticketSubtotal, snackSubtotal, selectedShow.format),
    [appliedPromo, ticketSubtotal, snackSubtotal, selectedShow.format]
  );

  const fees = useMemo(
    () => calculateFees(selectedSeats.length, ticketSubtotal, snackSubtotal, promoResult.discount),
    [selectedSeats.length, ticketSubtotal, snackSubtotal, promoResult.discount]
  );

  const categories = ['All', 'Popcorn', 'Snacks', 'Beverages', 'Combos'];
  const visibleSnacks =
    snackCategory === 'All' ? SNACKS : SNACKS.filter((item) => item.category === snackCategory);

  const handleApplyPromo = (codeOverride) => {
    const code = (codeOverride !== undefined ? codeOverride : promoInput).trim().toUpperCase();
    setPromoInput(code);
    if (!code) {
      setAppliedPromo('');
      setPromoError('');
      return;
    }
    const result = calculateDiscount(code, ticketSubtotal, snackSubtotal, selectedShow.format);
    if (result.error) {
      setPromoError(result.error);
      setAppliedPromo('');
    } else {
      setPromoError('');
      setAppliedPromo(code);
    }
  };

  const validateAndSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    if (!customerName.trim() || customerName.trim().length < 2) {
      errors.customerName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      errors.customerEmail = 'Please enter a valid email address for your e-ticket.';
    }
    if (!/^\d{10}$/.test(customerPhone.replace(/\D/g, ''))) {
      errors.customerPhone = 'Enter a valid 10-digit mobile number.';
    }

    if (paymentMethod === 'upi' && !/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
      errors.upiId = 'Enter a valid UPI ID (e.g., name@upi).';
    }
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12) errors.cardNumber = 'Enter a valid card number (demo).';
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry.trim())) errors.cardExpiry = 'Use MM/YY format.';
      if (!/^\d{3,4}$/.test(cardCvv.trim())) errors.cardCvv = '3 or 4 digits.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    onConfirmBooking({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.replace(/\D/g, ''),
      paymentMethod:
        paymentMethod === 'upi' ? 'UPI' : paymentMethod === 'card' ? 'Credit / Debit Card' : 'Net Banking',
      snacks: selectedSnacks,
      ticketSubtotal,
      snackSubtotal,
      convenienceFee: fees.convenienceFee,
      gst: fees.gst,
      promoCode: promoResult.applied ? promoResult.applied.code : null,
      discount: promoResult.discount,
      grandTotal: fees.grandTotal
    });
  };

  return (
    <form onSubmit={validateAndSubmit} noValidate>
      <div className="row g-4">
        <div className="col-lg-8 d-flex flex-column gap-4">
          {/* Snacks Add-on */}
          <div className="cb-panel p-3 p-md-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div>
                <h3 className="h5 fw-bold text-white mb-0 d-inline-flex align-items-center gap-2">
                  <span className="text-gold">
                    <PopcornIcon size={20} />
                  </span>
                  Add Cinema Snacks &amp; Combos
                </h3>
                <div className="small text-muted-cb">Optional • Skip the interval queue and pick up at Express Counter</div>
              </div>
            </div>

            <div className="d-flex gap-2 overflow-auto pb-2 mb-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cb-pill ${snackCategory === cat ? 'active' : ''}`}
                  onClick={() => setSnackCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="row g-3">
              {visibleSnacks.map((snack) => {
                const qty = snackCart[snack.id] || 0;
                return (
                  <div key={snack.id} className="col-md-6">
                    <div className="p-3 rounded-4 bg-dark bg-opacity-50 border border-secondary border-opacity-25 h-100 d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                        <div>
                          <span
                            className="badge rounded-pill bg-success bg-opacity-25 text-success mb-1"
                            style={{ fontSize: '0.68rem' }}
                          >
                            VEG • {snack.tag}
                          </span>
                          <h4 className="h6 fw-bold text-white mb-1">{snack.name}</h4>
                        </div>
                        <span className="fw-bold text-gold">{formatCurrency(snack.price)}</span>
                      </div>
                      <p className="small text-muted-cb mb-3">{snack.description}</p>

                      <div className="mt-auto d-flex justify-content-end">
                        {qty === 0 ? (
                          <button
                            type="button"
                            className="btn btn-sm btn-cb-ghost px-3"
                            onClick={() => onUpdateSnackQty(snack.id, 1)}
                          >
                            + Add
                          </button>
                        ) : (
                          <div className="d-inline-flex align-items-center gap-2 rounded-pill bg-danger bg-opacity-25 border border-danger border-opacity-50 px-2 py-1">
                            <button
                              type="button"
                              className="btn btn-sm text-white p-0 px-2"
                              onClick={() => onUpdateSnackQty(snack.id, qty - 1)}
                              aria-label={`Remove one ${snack.name}`}
                            >
                              −
                            </button>
                            <span className="small fw-bold text-white">{qty}</span>
                            <button
                              type="button"
                              className="btn btn-sm text-white p-0 px-2"
                              onClick={() => onUpdateSnackQty(snack.id, qty + 1)}
                              aria-label={`Add one more ${snack.name}`}
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Details */}
          <div className="cb-panel p-3 p-md-4">
            <h3 className="h5 fw-bold text-white mb-1">Contact Details</h3>
            <p className="small text-muted-cb mb-3">Your digital e-ticket and booking summary will be linked to these details.</p>

            <div className="row g-3">
              <div className="col-md-4">
                <label htmlFor="customerName" className="form-label small text-muted-cb">
                  Full Name *
                </label>
                <input
                  id="customerName"
                  type="text"
                  className={`form-control cb-input ${formErrors.customerName ? 'is-invalid' : ''}`}
                  placeholder="Priya Sharma"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
                {formErrors.customerName && <div className="invalid-feedback">{formErrors.customerName}</div>}
              </div>

              <div className="col-md-4">
                <label htmlFor="customerEmail" className="form-label small text-muted-cb">
                  Email Address *
                </label>
                <input
                  id="customerEmail"
                  type="email"
                  className={`form-control cb-input ${formErrors.customerEmail ? 'is-invalid' : ''}`}
                  placeholder="priya@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
                {formErrors.customerEmail && <div className="invalid-feedback">{formErrors.customerEmail}</div>}
              </div>

              <div className="col-md-4">
                <label htmlFor="customerPhone" className="form-label small text-muted-cb">
                  Mobile Number *
                </label>
                <input
                  id="customerPhone"
                  type="tel"
                  maxLength={10}
                  className={`form-control cb-input ${formErrors.customerPhone ? 'is-invalid' : ''}`}
                  placeholder="9876543210"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                />
                {formErrors.customerPhone && <div className="invalid-feedback">{formErrors.customerPhone}</div>}
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="cb-panel p-3 p-md-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h3 className="h5 fw-bold text-white mb-0">Payment Method</h3>
              <span className="badge text-bg-warning text-dark">Simulated Demo Checkout</span>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
              {[
                { id: 'upi', label: 'UPI / QR' },
                { id: 'card', label: 'Credit / Debit Card' },
                { id: 'netbanking', label: 'Net Banking' }
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  className={`cb-pill ${paymentMethod === method.id ? 'active' : ''}`}
                  onClick={() => setPaymentMethod(method.id)}
                >
                  {method.label}
                </button>
              ))}
            </div>

            {paymentMethod === 'upi' && (
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="upiId" className="form-label small text-muted-cb">
                    UPI ID
                  </label>
                  <input
                    id="upiId"
                    type="text"
                    className={`form-control cb-input ${formErrors.upiId ? 'is-invalid' : ''}`}
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                  {formErrors.upiId && <div className="invalid-feedback">{formErrors.upiId}</div>}
                </div>
                <div className="col-md-6 d-flex align-items-end">
                  <p className="small text-muted-cb mb-2">
                    No real money is charged. Use any valid-looking UPI ID to complete the demo booking.
                  </p>
                </div>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="cardNumber" className="form-label small text-muted-cb">
                    Card Number (Demo)
                  </label>
                  <input
                    id="cardNumber"
                    type="text"
                    maxLength={19}
                    className={`form-control cb-input ${formErrors.cardNumber ? 'is-invalid' : ''}`}
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                  {formErrors.cardNumber && <div className="invalid-feedback">{formErrors.cardNumber}</div>}
                </div>
                <div className="col-6 col-md-3">
                  <label htmlFor="cardExpiry" className="form-label small text-muted-cb">
                    Expiry
                  </label>
                  <input
                    id="cardExpiry"
                    type="text"
                    maxLength={5}
                    className={`form-control cb-input ${formErrors.cardExpiry ? 'is-invalid' : ''}`}
                    placeholder="12/29"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                  />
                  {formErrors.cardExpiry && <div className="invalid-feedback">{formErrors.cardExpiry}</div>}
                </div>
                <div className="col-6 col-md-3">
                  <label htmlFor="cardCvv" className="form-label small text-muted-cb">
                    CVV
                  </label>
                  <input
                    id="cardCvv"
                    type="password"
                    maxLength={4}
                    className={`form-control cb-input ${formErrors.cardCvv ? 'is-invalid' : ''}`}
                    placeholder="123"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                  />
                  {formErrors.cardCvv && <div className="invalid-feedback">{formErrors.cardCvv}</div>}
                </div>
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="bankSelect" className="form-label small text-muted-cb">
                    Select Bank (Demo)
                  </label>
                  <select id="bankSelect" className="form-select cb-select">
                    <option>State Bank of India</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Order Summary */}
        <div className="col-lg-4">
          <div className="cb-panel p-4 position-sticky" style={{ top: '96px' }}>
            <h3 className="h5 fw-bold text-white mb-3">Booking Summary</h3>

            <div className="d-flex gap-3 pb-3 mb-3 border-bottom border-secondary border-opacity-25">
              <img
                src={movie.poster}
                alt={movie.title}
                className="rounded-3 object-fit-cover"
                style={{ width: '58px', height: '86px' }}
              />
              <div>
                <div className="fw-bold text-white">{movie.title}</div>
                <div className="small text-muted-cb">
                  {selectedShow.format} • {selectedShow.language}
                </div>
                <div className="small text-light mt-1">{cinema.name}</div>
                <div className="small text-gold">
                  {selectedDate.fullLabel} • {selectedShow.time}
                </div>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mb-3 pb-3 border-bottom border-secondary border-opacity-25">
              <label htmlFor="promoInput" className="form-label small text-muted-cb d-flex align-items-center gap-1">
                <TagIcon size={14} /> Apply Promo Code
              </label>
              <div className="input-group input-group-sm">
                <input
                  id="promoInput"
                  type="text"
                  className="form-control cb-input"
                  placeholder="FIRST100 / MOVIE20"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                />
                <button
                  type="button"
                  className="btn btn-cb-gold"
                  onClick={() => handleApplyPromo()}
                >
                  Apply
                </button>
              </div>
              {promoError && <div className="small text-danger mt-2">{promoError}</div>}
              {promoResult.applied && (
                <div className="small text-success mt-2 d-flex justify-content-between align-items-center">
                  <span className="d-inline-flex align-items-center gap-1">
                    <CheckCircleIcon size={14} /> {promoResult.applied.code} applied!
                  </span>
                  <button
                    type="button"
                    className="btn btn-link btn-sm text-muted-cb p-0"
                    onClick={() => handleApplyPromo('')}
                  >
                    Remove
                  </button>
                </div>
              )}
              <div className="d-flex flex-wrap gap-1 mt-2">
                {OFFERS.slice(0, 3).map((offer) => (
                  <button
                    key={offer.code}
                    type="button"
                    className="badge border border-secondary border-opacity-50 bg-transparent text-gold fw-normal"
                    style={{ fontSize: '0.68rem', cursor: 'pointer' }}
                    onClick={() => handleApplyPromo(offer.code)}
                  >
                    {offer.code}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="d-flex flex-column gap-2 small mb-3">
              <div className="d-flex justify-content-between">
                <span className="text-muted-cb">
                  Tickets ({selectedSeats.map((s) => s.id).join(', ')})
                </span>
                <span className="text-white">{formatCurrency(ticketSubtotal)}</span>
              </div>

              {selectedSnacks.length > 0 && (
                <div className="d-flex justify-content-between">
                  <span className="text-muted-cb">
                    Snacks ({selectedSnacks.reduce((acc, s) => acc + s.qty, 0)} items)
                  </span>
                  <span className="text-white">{formatCurrency(snackSubtotal)}</span>
                </div>
              )}

              <div className="d-flex justify-content-between">
                <span className="text-muted-cb">Convenience Fee</span>
                <span className="text-white">{formatCurrency(fees.convenienceFee)}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted-cb">GST (18% on fee)</span>
                <span className="text-white">{formatCurrency(fees.gst)}</span>
              </div>
              {promoResult.discount > 0 && (
                <div className="d-flex justify-content-between text-success fw-semibold">
                  <span>Promo Discount</span>
                  <span>−{formatCurrency(promoResult.discount)}</span>
                </div>
              )}
            </div>

            <div className="d-flex justify-content-between align-items-center pt-3 mb-4 border-top border-secondary border-opacity-25">
              <span className="fw-semibold text-white">Total Payable</span>
              <span className="fs-4 fw-bold text-gold">{formatCurrency(fees.grandTotal)}</span>
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-cb-primary py-2 fs-6">
                Pay {formatCurrency(fees.grandTotal)} &amp; Confirm
              </button>
              <button type="button" className="btn btn-cb-ghost btn-sm" onClick={onBack}>
                Back to Seat Map
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
