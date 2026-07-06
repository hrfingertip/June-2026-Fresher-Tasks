const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3005;
const HOLD_TIMEOUT = 5 * 60 * 1000;

app.use(express.json());
app.use(express.static(__dirname));

const shows = [
  { id: 'show-1', showNum: '51', title: 'Interstellar', screen: 'Screen 1', day: 'Wed', time: '06:30 PM' },
  { id: 'show-2', showNum: '52', title: 'Inception', screen: 'Screen 1', day: 'Wed', time: '09:30 PM' },
  { id: 'show-3', showNum: '53', title: 'Dune: Part Two', screen: 'Screen 2', day: 'Thu', time: '05:00 PM' }
];

const seatStates = {};
let bookings = [];

shows.forEach(show => {
  seatStates[show.id] = {};
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach(row => {
    let price = 250, category = 'Standard';
    if (row === 'A' || row === 'B') { price = 350; category = 'Premium'; }
    else if (row === 'H') { price = 150; category = 'Economy'; }

    for (let col = 1; col <= 10; col++) {
      const id = `${row}${col}`;
      seatStates[show.id][id] = { id, row, col, category, price, status: 'available', heldBy: null, heldAt: null };
    }
  });

  if (show.id === 'show-1') {
    ['A10', 'B1', 'C9', 'D4', 'E1', 'F10', 'G5', 'H8', 'H9'].forEach(id => {
      seatStates[show.id][id].status = 'booked';
    });
  }
});

function getShowTime(showId) {
  const show = shows.find(s => s.id === showId);
  const showDate = new Date();
  const diff = (show.day === 'Thu' ? 4 : 3) - showDate.getDay();
  showDate.setDate(showDate.getDate() + diff);
  
  const [time, ampm] = show.time.split(' ');
  let [hrs, mins] = time.split(':').map(Number);
  if (ampm === 'PM' && hrs !== 12) hrs += 12;
  if (ampm === 'AM' && hrs === 12) hrs = 0;
  
  showDate.setHours(hrs, mins, 0, 0);
  return showDate;
}

const isLocked = (showId) => (getShowTime(showId).getTime() - Date.now()) < 2 * 60 * 60 * 1000;

app.get('/api/shows', (req, res) => {
  res.json(shows.map(s => ({
    ...s,
    seatsLeft: Object.values(seatStates[s.id]).filter(seat => seat.status === 'available').length
  })));
});

app.get('/api/seats', (req, res) => {
  res.json({ show: shows.find(s => s.id === req.query.showId), seats: seatStates[req.query.showId] });
});

app.post('/api/hold', (req, res) => {
  const { showId, seats, userId } = req.body;
  const showSeats = seatStates[showId];
  const now = Date.now();
  const taken = seats.filter(id => showSeats[id].status === 'booked' || (showSeats[id].status === 'held' && showSeats[id].heldBy !== userId && (now - showSeats[id].heldAt < HOLD_TIMEOUT)));

  if (taken.length > 0) {
    return res.status(409).json({ success: false, errorCode: 'SEAT_TAKEN', error: `Seat ${taken[0]} is already held/booked.` });
  }

  seats.forEach(id => {
    showSeats[id].status = 'held';
    showSeats[id].heldBy = userId;
    showSeats[id].heldAt = now;
  });

  res.json({ success: true, expiresAt: now + HOLD_TIMEOUT, holdDurationMs: HOLD_TIMEOUT });
});

app.post('/api/release', (req, res) => {
  const { showId, seats, userId } = req.body;
  seats.forEach(id => {
    const s = seatStates[showId][id];
    if (s && s.status === 'held' && s.heldBy === userId) {
      s.status = 'available';
      s.heldBy = s.heldAt = null;
    }
  });
  res.json({ success: true });
});

app.post('/api/pay', (req, res) => {
  const { showId, seats, userId } = req.body;
  const showSeats = seatStates[showId];
  const now = Date.now();
  const expired = seats.filter(id => showSeats[id].status !== 'held' || showSeats[id].heldBy !== userId || (now - showSeats[id].heldAt >= HOLD_TIMEOUT));

  if (expired.length > 0) {
    return res.status(410).json({ success: false, error: 'Hold expired. Try again.' });
  }

  let subtotal = seats.reduce((sum, id) => sum + showSeats[id].price, 0);
  const fee = seats.length * 25;
  const total = subtotal + fee + Math.round((subtotal + fee) * 0.18);

  seats.forEach(id => {
    showSeats[id].status = 'booked';
    showSeats[id].heldBy = showSeats[id].heldAt = null;
  });

  const show = shows.find(s => s.id === showId);
  const bookingId = `CIN-${show.showNum}-${Math.floor(1000 + Math.random() * 9000)}`;

  bookings.push({ bookingId, showId, movieTitle: show.title, seatsBooked: seats, time: `${show.day} ${show.time}`, userId, convenienceFee: fee, totalPaid: total });
  res.json({ success: true, bookingId, movieTitle: show.title, seatsBooked: seats, time: `${show.day} ${show.time}`, totalPaid: total });
});

app.get('/api/bookings', (req, res) => {
  res.json(bookings.filter(b => b.userId === req.query.userId).map(b => ({ ...b, isLocked: isLocked(b.showId) })));
});

app.post('/api/bookings/cancel', (req, res) => {
  const { bookingId, userId } = req.body;
  const idx = bookings.findIndex(b => b.bookingId === bookingId && b.userId === userId);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });

  const b = bookings[idx];
  if (isLocked(b.showId)) return res.status(400).json({ error: 'Show starts in less than 2 hours. Locked.' });

  b.seatsBooked.forEach(id => {
    seatStates[b.showId][id].status = 'available';
  });

  const refund = b.totalPaid - b.convenienceFee;
  bookings.splice(idx, 1);
  res.json({ success: true, refundAmount: refund, convenienceFeeRetained: b.convenienceFee });
});

setInterval(() => {
  const now = Date.now();
  Object.values(seatStates).forEach(showSeats => {
    Object.values(showSeats).forEach(s => {
      if (s.status === 'held' && (now - s.heldAt >= HOLD_TIMEOUT)) {
        s.status = 'available';
        s.heldBy = s.heldAt = null;
      }
    });
  });
}, 5000);

app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
