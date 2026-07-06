const API = "http://localhost:8081/api/seats";

const grid = document.getElementById("seatGrid");
const selected = document.getElementById("selectedSeat");
const status = document.getElementById("statusText");
const timer = document.getElementById("timerText");
const message = document.getElementById("message");

const type = document.getElementById("seatTypeText");
const price = document.getElementById("seatPriceText");
const gst = document.getElementById("gstText");
const total = document.getElementById("totalText");

let currentSeat = null;
let interval;

const seatPrice = {
  A: 150,
  B: 250,
  C: 350
};

async function loadSeats() {
  const res = await fetch(API);
  const seats = await res.json();

  grid.innerHTML = "";

  seats.forEach(seat => {
    const btn = document.createElement("button");

    btn.textContent = seat.seatCode;
    btn.className = "seat " + seat.status.toLowerCase();

    if (seat.status === "BOOKED")
      btn.disabled = true;

    if (currentSeat && currentSeat.seatCode === seat.seatCode)
      btn.classList.add("selected");

    btn.onclick = () => {
      currentSeat = seat;

      selected.textContent = seat.seatCode;
      status.textContent = seat.status;

      let seatType =
        seat.seatRow === "A"
          ? "Economy"
          : seat.seatRow === "B"
          ? "Standard"
          : "Premium";

      let base = seatPrice[seat.seatRow];
      let gstValue = (base + 25) * 0.18;

      type.textContent = seatType;
      price.textContent = "Rs. " + base;
      gst.textContent = "Rs. " + gstValue.toFixed(2);
      total.textContent = "Rs. " + (base + 25 + gstValue).toFixed(2);

      loadSeats();
    };

    grid.appendChild(btn);
  });
}

document.getElementById("holdBtn").onclick = async () => {

  if (!currentSeat) {
    message.textContent = "Select a seat";
    return;
  }

  const res = await fetch(`${API}/${currentSeat.seatCode}/hold`, {
    method: "POST"
  });

  const seat = await res.json();

  if (!res.ok) {
    message.textContent = seat.detail;
    return;
  }

  message.textContent = "Seat Confirmed";
  status.textContent = "HELD";

  clearInterval(interval);

  interval = setInterval(() => {

    let sec = Math.max(
      0,
      Math.floor((new Date(seat.holdExpiresAt) - Date.now()) / 1000)
    );

    timer.textContent =
      "Expires in " +
      Math.floor(sec / 60) +
      ":" +
      String(sec % 60).padStart(2, "0");

    if (sec === 0) {
      clearInterval(interval);
      loadSeats();
    }

  }, 1000);

  loadSeats();
};

loadSeats();