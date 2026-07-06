import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookingAPI, getSessionId } from '../api/api';
import CancelButton from './CancelButton';
import './MyBookings.css';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const sessionId = getSessionId();

  function load() {
    BookingAPI.getForSession(sessionId)
      .then((data) => setBookings(data.sort((a, b) => b.bookingId - a.bookingId)))
      .finally(() => setLoading(false));
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, []);

  if (loading) return <p className="muted">Loading your bookings...</p>;

  return (
    <div>
      <h1 className="page-title">My Bookings</h1>

      {bookings.length === 0 && (
        <div className="card">
          <p className="muted">You haven't booked any shows yet in this session.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: 10, display: 'inline-block' }}>
            Browse Shows
          </Link>
        </div>
      )}

      <div className="bookings-list">
        {bookings.map((b) => (
          <div className="card booking-item" key={b.bookingId}>
            <div className="booking-item-main">
              <h3>{b.movieName}</h3>
              <p className="muted">
                {b.theatreName} &middot; {b.screenName}
              </p>
              <p className="muted">{new Date(b.showTime).toLocaleString('en-IN')}</p>
              <p style={{ fontWeight: 700 }}>Seats: {b.seatLabels.join(', ')}</p>
              <p className="muted">Total paid: ₹{b.priceBreakdown.totalAmount.toFixed(2)}</p>
              <span className={`badge ${b.status === 'CANCELLED' ? 'badge-danger' : 'badge-success'}`}>
                {b.status}
              </span>
            </div>
            <div className="booking-item-actions">
              <Link className="btn btn-secondary" to={`/booking/${b.bookingId}`}>
                View Ticket
              </Link>
              {b.status === 'CONFIRMED' && b.cancellable && (
                <CancelButton bookingId={b.bookingId} onCancelled={load} />
              )}
              {b.status === 'CONFIRMED' && !b.cancellable && (
                <p className="muted" style={{ fontSize: 12, maxWidth: 180 }}>
                  Cancellation window closed
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
