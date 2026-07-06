import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ShowList from './components/ShowList';
import SeatMap from './components/SeatMap';
import PaymentPage from './components/PaymentPage';
import BookingConfirmation from './components/BookingConfirmation';
import MyBookings from './components/MyBookings';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="navbar">
          <Link to="/" className="brand">
            Cine<span className="brand-accent">Seat</span>
          </Link>
          <nav>
            <Link to="/">Shows</Link>
            <Link to="/my-bookings">My Bookings</Link>
          </nav>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<ShowList />} />
            <Route path="/show/:showId" element={<SeatMap />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/booking/:bookingId" element={<BookingConfirmation />} />
            <Route path="/my-bookings" element={<MyBookings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
