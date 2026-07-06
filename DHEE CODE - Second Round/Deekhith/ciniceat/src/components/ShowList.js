import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShowAPI } from '../api/api';
import './ShowList.css';

function formatDateTime(dt) {
  const d = new Date(dt);
  return d.toLocaleString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ShowList() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    ShowAPI.getAll()
      .then(setShows)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="muted">Loading shows...</p>;

  return (
    <div>
      <h1 className="page-title">Now Showing</h1>
      <div className="show-grid">
        {shows.map((show) => (
          <div className="show-card card" key={show.id}>
            <div className="poster-placeholder">{show.movieName.charAt(0)}</div>
            <h3>{show.movieName}</h3>
            <p className="muted">
              {show.theatreName} &middot; {show.screenName}
            </p>
            <p className="muted">{formatDateTime(show.showTime)}</p>
            <button className="btn btn-primary" onClick={() => navigate(`/show/${show.id}`)}>
              Select Seats
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
