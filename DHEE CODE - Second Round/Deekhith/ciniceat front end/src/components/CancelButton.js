import React, { useState } from 'react';
import { BookingAPI } from '../api/api';

export default function CancelButton({ bookingId, onCancelled }) {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleCancel() {
    setLoading(true);
    setError('');
    try {
      await BookingAPI.cancel(bookingId);
      setConfirming(false);
      onCancelled();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not cancel booking.');
    } finally {
      setLoading(false);
    }
  }

  if (!confirming) {
    return (
      <button className="btn btn-danger" onClick={() => setConfirming(true)}>
        Cancel Booking
      </button>
    );
  }

  return (
    <div>
      {error && <p style={{ color: '#ff8a95', fontSize: 13 }}>{error}</p>}
      <p style={{ fontWeight: 600 }}>Are you sure you want to cancel this booking?</p>
      <div style={{ display: 'flex', gap: 10 }}>
        <button className="btn btn-danger" onClick={handleCancel} disabled={loading}>
          {loading ? 'Cancelling...' : 'Yes, cancel it'}
        </button>
        <button className="btn btn-secondary" onClick={() => setConfirming(false)} disabled={loading}>
          Keep booking
        </button>
      </div>
    </div>
  );
}
