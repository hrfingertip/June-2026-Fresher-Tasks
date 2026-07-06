const seatContainer = document.getElementById("seatContainer");
const selectedSeatsElement = document.getElementById("selectedSeats");
const totalAmountElement = document.getElementById("totalAmount");
const timerElement = document.getElementById("timer");
const payBtn = document.getElementById("payBtn");

const modal = document.getElementById("confirmationModal");
const confirmSeats = document.getElementById("confirmSeats");
const confirmTotal = document.getElementById("confirmTotal");
const closeBtn = document.getElementById("closeBtn");

let seats = [];
let selectedSeats = [];

let timer;
let timeLeft = 300;

async function loadSeats() {

    const response = await fetch("http://localhost:8080/api/seats");

    seats = await response.json();

    displaySeats();
}

loadSeats();

function displaySeats() {

    seatContainer.innerHTML = "";

    seats.forEach(seat => {

        const div = document.createElement("div");

        div.classList.add("seat");

        div.innerText = seat.seatNumber;

        if (seat.status === "BOOKED") {

            div.classList.add("booked");

        }
        else if (selectedSeats.some(s => s.id === seat.id)) {

            div.classList.add("selected");

        }
        else {

            div.classList.add("available");

        }

        if (seat.status !== "BOOKED") {

            div.addEventListener("click", () => toggleSeat(seat));

        }

        seatContainer.appendChild(div);

    });

}

async function toggleSeat(seat) {

    const index = selectedSeats.findIndex(s => s.id === seat.id);

    if (index !== -1) {

        selectedSeats.splice(index, 1);

        updateBookingInfo();

        return;
    }

    const response = await fetch("http://localhost:8080/api/seats/hold", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            seatNumbers: [seat.seatNumber]

        })

    });
    console.log(response);
    
    if (!response.ok) {

        alert("Seat is no longer available.");

        loadSeats();

        return;
    }
    selectedSeats.push(seat);

    updateBookingInfo();
    if (selectedSeats.length === 1) {

        startTimer();

    }

}
function updateBookingInfo() {

    displaySeats();

    if (selectedSeats.length === 0) {

        selectedSeatsElement.innerText = "None";

        totalAmountElement.innerText = "0";

        payBtn.style.display = "none";

        clearInterval(timer);

        timerElement.innerText = "05:00";

        return;
    }
    selectedSeatsElement.innerText =
        selectedSeats.map(seat => seat.seatNumber).join(", ");

    const total =
        selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

    totalAmountElement.innerText = total;

    payBtn.style.display = "inline-block";

}
function startTimer() {

    clearInterval(timer);

    timeLeft = 300;

    timer = setInterval(() => {

        const minutes = Math.floor(timeLeft / 60);

        const seconds = timeLeft % 60;

        timerElement.innerText =
            `${minutes}:${seconds.toString().padStart(2, "0")}`;

        timeLeft--;

        if (timeLeft < 0) {

            clearInterval(timer);

            releaseSeats();

        }

    }, 1000);
}
async function releaseSeats() {

    if (selectedSeats.length === 0) return;

    await fetch("http://localhost:8080/api/seats/release", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            seatNumbers:
                selectedSeats.map(seat => seat.seatNumber)

        })

    });

    selectedSeats = [];

    updateBookingInfo();

    loadSeats();

}

payBtn.addEventListener("click", async () => {

    const response = await fetch("http://localhost:8080/api/seats/book", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            seatNumbers:
                selectedSeats.map(seat => seat.seatNumber)

        })

    });

    if (!response.ok) {

        alert("Booking Failed");

        loadSeats();

        return;

    }
    clearInterval(timer);
    const total =
        selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

    confirmSeats.innerText =
        selectedSeats.map(seat => seat.seatNumber).join(", ");

    confirmTotal.innerText = total;

    modal.style.display = "flex";

    selectedSeats = [];

    updateBookingInfo();

    loadSeats();

});

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});


setInterval(loadSeats, 5000);