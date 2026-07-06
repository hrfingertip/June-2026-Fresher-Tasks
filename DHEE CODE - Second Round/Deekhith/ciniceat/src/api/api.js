import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

const client = axios.create({ baseURL: API_BASE });

// A per-browser-tab session id is used to identify who is holding which seats.
export function getSessionId() {
  let sessionId = sessionStorage.getItem('cineseat_session_id');
  if (!sessionId) {
    sessionId = 'sess_' + Math.random().toString(36).substring(2) + Date.now();
    sessionStorage.setItem('cineseat_session_id', sessionId);
  }
  return sessionId;
}

export const ShowAPI = {
  getAll: () => client.get('/shows').then((r) => r.data),
  getById: (id) => client.get(`/shows/${id}`).then((r) => r.data),
};

export const SeatAPI = {
  getSeatsForShow: (showId) => client.get(`/seats/show/${showId}`).then((r) => r.data),
  holdSeats: (seatIds, sessionId) =>
    client.post('/seats/hold', { seatIds, sessionId }).then((r) => r.data),
  releaseHold: (seatIds, sessionId) =>
    client.post('/seats/release', { seatIds, sessionId }).then((r) => r.data),
};

export const BookingAPI = {
  confirm: (payload) => client.post('/bookings/confirm', payload).then((r) => r.data),
  getById: (id) => client.get(`/bookings/${id}`).then((r) => r.data),
  getForSession: (sessionId) => client.get(`/bookings/session/${sessionId}`).then((r) => r.data),
  cancel: (id) => client.post(`/bookings/${id}/cancel`).then((r) => r.data),
};

export default client;
