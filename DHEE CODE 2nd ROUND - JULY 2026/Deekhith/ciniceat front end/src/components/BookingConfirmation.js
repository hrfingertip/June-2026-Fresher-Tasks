import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookingAPI } from '../api/api';
import CancelButton from './CancelButton';
import './BookingConfirmation.css';

export default function BookingConfirmation() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  function load() {
    BookingAPI.getById(bookingId)
      .then(setBooking)
      .finally(() => setLoading(false));
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, [bookingId]);

  if (loading) return <p className="muted">Loading ticket...</p>;
  if (!booking) return <p className="muted">Booking not found.</p>;

  const cancelled = booking.status === 'CANCELLED';

  return (
    <div>
      <h1 className="page-title">{cancelled ? 'Booking Cancelled' : 'Booking Confirmed 🎬'}</h1>

      <div className={`ticket ${cancelled ? 'ticket-cancelled' : ''}`}>
        <div className="ticket-main">
          <h2>{booking.movieName}</h2>
          <p className="muted">
            {booking.theatreName} &middot; {booking.screenName}
          </p>
          <p className="muted">{new Date(booking.showTime).toLocaleString('en-IN')}</p>

          <div className="ticket-row">
            <div>
              <span className="ticket-label">Seats</span>
              <p className="ticket-value">{booking.seatLabels.join(', ')}</p>
            </div>
            <div>
              <span className="ticket-label">Booking ID</span>
              <p className="ticket-value">#{booking.bookingId}</p>
            </div>
            <div>
              <span className="ticket-label">Status</span>
              <p className={`ticket-value ${cancelled ? 'text-danger' : 'text-success'}`}>
                {booking.status}
              </p>
            </div>
          </div>

          <hr className="divider" />

          <div className="price-row">
            <span>Ticket price</span>
            <span>₹{booking.priceBreakdown.baseAmount.toFixed(2)}</span>
          </div>
          <div className="price-row">
            <span>Convenience fee</span>
            <span>₹{booking.priceBreakdown.convenienceFee.toFixed(2)}</span>
          </div>
          <div className="price-row">
            <span>GST ({booking.priceBreakdown.gstPercent}%)</span>
            <span>₹{booking.priceBreakdown.gstAmount.toFixed(2)}</span>
          </div>
          <div className="price-row total-row">
            <span>Total Paid</span>
            <span>₹{booking.priceBreakdown.totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <div className="ticket-stub">
          <p className="muted" style={{ fontSize: 12 }}>Scan at entry</p>
          <div className="qr-placeholder">QR</div>
          <p style={{ fontSize: 12, textAlign: 'center' }}>{booking.customerName}</p>
        </div>
      </div>

      {!cancelled && (
        <div className="card" style={{ marginTop: 18 }}>
          {booking.cancellable ? (
            <>
              <p className="muted">
                Free cancellation available until{' '}
                <strong>{new Date(booking.cancellationDeadline).toLocaleString('en-IN')}</strong>{' '}
                (2 hours before showtime).
              </p>
              <CancelButton bookingId={booking.bookingId} onCancelled={load} />
            </>
          ) : (
            <p className="muted">
              Cancellation window has closed. Bookings can only be cancelled up to 2 hours before
              showtime.
            </p>
          )}
        </div>
      )}

      <Link to="/" className="btn btn-secondary" style={{ marginTop: 18, display: 'inline-block' }}>
        Book Another Show
      </Link>
    </div>
  );
}
