const container = document.getElementById("seatContainer");

let selected = [];
const price = 200;

for (let i = 1; i <= 40; i++) {

    let seat = document.createElement("div");
    seat.className = "seat";
    seat.innerHTML = i;

    seat.onclick = function () {

        if (seat.classList.contains("booked")) {
            return;
        }

        if (seat.classList.contains("selected")) {
            seat.classList.remove("selected");
            selected = selected.filter(s => s !== i);
        } else {
            seat.classList.add("selected");
            selected.push(i);
        }

        document.getElementById("selectedSeats").innerHTML =
            selected.length ? selected.join(", ") : "None";

        document.getElementById("total").innerHTML =
            selected.length * price;
    };

    container.appendChild(seat);
}

function holdSeats() {

    alert("Seats are held for 5 minutes (Demo)");

}

function bookSeats() {

    document.querySelectorAll(".selected").forEach(seat => {
        seat.classList.remove("selected");
        seat.classList.add("booked");
    });

    selected = [];

    document.getElementById("selectedSeats").innerHTML = "None";
    document.getElementById("total").innerHTML = "0";

    alert("Booking Successful (Demo)");
}

function cancelBooking() {

    document.querySelectorAll(".booked").forEach(seat => { 
        seat.classList.remove("booked");
    });

    alert("Booking Cancelled (Demo)");
}