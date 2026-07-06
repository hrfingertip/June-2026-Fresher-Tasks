import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ShowAPI, SeatAPI, getSessionId } from '../api/api';
import './SeatMap.css';

const CATEGORY_LABELS = {
  PREMIUM: 'Premium',
  STANDARD: 'Standard',
  ECONOMY: 'Economy',
};

export default function SeatMap() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const sessionId = getSessionId();

  const [show, setShow] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [error, setError] = useState('');
  const [holding, setHolding] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadSeats = useCallback(() => {
    SeatAPI.getSeatsForShow(showId).then(setSeats);
  }, [showId]);

  useEffect(() => {
    Promise.all([ShowAPI.getById(showId), SeatAPI.getSeatsForShow(showId)])
      .then(([showData, seatData]) => {
        setShow(showData);
        setSeats(seatData);
      })
      .finally(() => setLoading(false));

    // Poll every 5s so seats another user just booked/held show up as unavailable
    const interval = setInterval(loadSeats, 5000);
    return () => clearInterval(interval);
  }, [showId, loadSeats]);

  const rows = useMemo(() => {
    const grouped = {};
    seats.forEach((seat) => {
      if (!grouped[seat.rowLabel]) grouped[seat.rowLabel] = [];
      grouped[seat.rowLabel].push(seat);
    });
    return Object.keys(grouped)
      .sort()
      .map((row) => ({ row, seats: grouped[row].sort((a, b) => a.seatNumber - b.seatNumber) }));
  }, [seats]);

  const selectedSeats = seats.filter((s) => selectedIds.includes(s.id));
  const baseTotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  function toggleSeat(seat) {
    setError('');
    if (seat.status === 'BOOKED') return;
    if (seat.status === 'HELD' && !selectedIds.includes(seat.id)) return; // held by someone else
    setSelectedIds((prev) =>
      prev.includes(seat.id) ? prev.filter((id) => id !== seat.id) : [...prev, seat.id]
    );
  }

  function seatClass(seat) {
    if (selectedIds.includes(seat.id)) return 'seat seat-selected';
    if (seat.status === 'BOOKED') return 'seat seat-booked';
    if (seat.status === 'HELD') return 'seat seat-held';
    return `seat seat-available seat-${seat.category.toLowerCase()}`;
  }

  async function handleProceed() {
    if (selectedIds.length === 0) return;
    setHolding(true);
    setError('');
    try {
      const holdResponse = await SeatAPI.holdSeats(selectedIds, sessionId);
      navigate('/payment', {
        state: {
          showId,
          seatIds: selectedIds,
          seats: holdResponse.seats,
          holdExpiry: holdResponse.holdExpiry,
          holdSeconds: holdResponse.holdSeconds,
          priceBreakdown: holdResponse.priceBreakdown,
          show,
        },
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Could not hold seats. Please try again.');
      loadSeats();
      setSelectedIds([]);
    } finally {
      setHolding(false);
    }
  }

  if (loading) return <p className="muted">Loading seat map...</p>;
  if (!show) return <p className="muted">Show not found.</p>;

  return (
    <div>
      <h1 className="page-title">{show.movieName}</h1>
      <p className="muted" style={{ marginTop: -14, marginBottom: 20 }}>
        {show.theatreName} &middot; {show.screenName} &middot;{' '}
        {new Date(show.showTime).toLocaleString('en-IN')}
      </p>

      {error && <div className="status-banner status-error">{error}</div>}

      <div className="card">
        <div className="screen-wrap">
          <div className="screen" />
          <p className="muted screen-label">All eyes this way please</p>
        </div>

        <div className="seat-grid">
          {rows.map(({ row, seats: rowSeats }) => (
            <div className="seat-row" key={row}>
              <span className="row-label">{row}</span>
              {rowSeats.map((seat) => (
                <button
                  key={seat.id}
                  className={seatClass(seat)}
                  onClick={() => toggleSeat(seat)}
                  disabled={seat.status === 'BOOKED' || (seat.status === 'HELD' && !selectedIds.includes(seat.id))}
                  title={`${seat.seatLabel} - ${CATEGORY_LABELS[seat.category]} - Rs.${seat.price}`}
                >
                  {seat.seatNumber}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="legend">
          <span><i className="dot dot-premium" /> Premium ₹350</span>
          <span><i className="dot dot-standard" /> Standard ₹250</span>
          <span><i className="dot dot-economy" /> Economy ₹150</span>
          <span><i className="dot dot-selected" /> Selected</span>
          <span><i className="dot dot-held" /> Held / Sold</span>
        </div>
      </div>

      <div className="card summary-bar">
        <div>
          <p className="muted" style={{ margin: 0 }}>
            {selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''} selected
          </p>
          <p style={{ margin: '4px 0', fontWeight: 700 }}>
            {selectedSeats.map((s) => s.seatLabel).join(', ') || '-'}
          </p>
          <p className="muted" style={{ margin: 0 }}>Subtotal: ₹{baseTotal.toFixed(2)}</p>
        </div>
        <button
          className="btn btn-primary"
          disabled={selectedIds.length === 0 || holding}
          onClick={handleProceed}
        >
          {holding ? 'Holding seats...' : `Proceed to Payment`}
        </button>
      </div>
      <p className="muted" style={{ marginTop: 10 }}>
        Once you proceed, your seats are locked for 5 minutes so nobody else can grab them while you pay.
      </p>
    </div>
  );
}
