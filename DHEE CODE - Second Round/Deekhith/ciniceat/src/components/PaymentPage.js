import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookingAPI, SeatAPI, getSessionId } from '../api/api';
import Timer from './Timer';
import './PaymentPage.css';

export default function PaymentPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const sessionId = getSessionId();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CARD');
  const [expired, setExpired] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!state) {
    return (
      <div className="card">
        <p>No active seat hold found. Please select seats again.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Go to Shows
        </button>
      </div>
    );
  }

  const { seats, priceBreakdown, holdExpiry, showId, seatIds, show } = state;

  async function handleExpire() {
    setExpired(true);
    try {
      await SeatAPI.releaseHold(seatIds, sessionId);
    } catch (e) {
      // seats will also be reclaimed by the backend's scheduled sweep either way
    }
  }

  async function handlePay(e) {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim()) {
      setError('Please enter your name and email.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const booking = await BookingAPI.confirm({
        showId,
        seatIds,
        sessionId,
        customerName,
        customerEmail,
        paymentMethod,
      });
      navigate(`/booking/${booking.bookingId}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Payment failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h1 className="page-title">Payment</h1>

      {!expired && (
        <div className="status-banner status-success">
          Seats held for you &mdash; complete payment within{' '}
          <Timer targetTime={holdExpiry} onExpire={handleExpire} />
        </div>
      )}
      {expired && (
        <div className="status-banner status-error">
          Your seat hold has expired and the seats have been released. Please go back and select
          seats again.
        </div>
      )}
      {error && <div className="status-banner status-error">{error}</div>}

      <div className="payment-grid">
        <div className="card">
          <h3>Booking Summary</h3>
          <p className="muted">{show?.movieName}</p>
          <p className="muted">
            {show?.theatreName} &middot; {show?.screenName}
          </p>
          <p className="muted">{show && new Date(show.showTime).toLocaleString('en-IN')}</p>
          <p style={{ fontWeight: 700 }}>Seats: {seats.map((s) => s.seatLabel).join(', ')}</p>

          <hr className="divider" />

          <div className="price-row">
            <span>Ticket price ({seats.length} seat{seats.length !== 1 ? 's' : ''})</span>
            <span>₹{priceBreakdown.baseAmount.toFixed(2)}</span>
          </div>
          <div className="price-row">
            <span>Convenience fee</span>
            <span>₹{priceBreakdown.convenienceFee.toFixed(2)}</span>
          </div>
          <div className="price-row">
            <span>GST ({priceBreakdown.gstPercent}%)</span>
            <span>₹{priceBreakdown.gstAmount.toFixed(2)}</span>
          </div>
          <hr className="divider" />
          <div className="price-row total-row">
            <span>Total Payable</span>
            <span>₹{priceBreakdown.totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <form className="card" onSubmit={handlePay}>
          <h3>Contact & Payment Details</h3>
          <label className="field-label">Full Name</label>
          <input
            className="field-input"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="e.g. Priya Sharma"
            disabled={expired}
          />

          <label className="field-label">Email</label>
          <input
            className="field-input"
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="you@example.com"
            disabled={expired}
          />

          <label className="field-label">Payment Method</label>
          <div className="payment-methods">
            {['CARD', 'UPI', 'NETBANKING'].map((method) => (
              <button
                type="button"
                key={method}
                className={`method-chip ${paymentMethod === method ? 'method-chip-active' : ''}`}
                onClick={() => setPaymentMethod(method)}
                disabled={expired}
              >
                {method === 'CARD' ? 'Card' : method === 'UPI' ? 'UPI' : 'Net Banking'}
              </button>
            ))}
          </div>

          <button className="btn btn-primary pay-btn" type="submit" disabled={expired || submitting}>
            {submitting ? 'Processing payment...' : `Pay ₹${priceBreakdown.totalAmount.toFixed(2)}`}
          </button>
          <p className="muted" style={{ marginTop: 10, fontSize: 12 }}>
            This is a simulated payment for demo purposes — no real charge is made.
          </p>
        </form>
      </div>
    </div>
  );
}
