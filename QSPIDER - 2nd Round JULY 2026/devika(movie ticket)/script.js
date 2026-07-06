const rows = "ABCDEFGH";

const seatsDiv = document.getElementById("seats");

const seatList = document.getElementById("seatList");
const subtotalTag = document.getElementById("subtotal");
const feeTag = document.getElementById("fee");
const gstTag = document.getElementById("gst");
const totalTag = document.getElementById("total");
const timer = document.getElementById("timer");

let selected = [];

let booked = ["A2", "B4"];

rows.split("").forEach(row => {

    for (let i = 1; i <= 10; i++) {

        let seat = document.createElement("div");

        seat.innerHTML = row + i;

        seat.className = "seat available";

        if (booked.includes(row + i)) {
            seat.className = "seat booked";
        }

        seat.onclick = () => selectSeat(seat, row + i);

        seatsDiv.appendChild(seat);

        if (i == 5) {

            let gap = document.createElement("div");
            gap.className = "gap";

            seatsDiv.appendChild(gap);

        }

    }

});

function selectSeat(box, seatName) {

    if (box.classList.contains("booked")) {
        alert("Seat already booked");
        return;
    }

    if (box.classList.contains("held")) {
        alert("Seat is held");
        return;
    }

    if (box.classList.contains("selected")) {

        box.classList.remove("selected");
        box.classList.add("available");

        selected = selected.filter(s => s != seatName);

    } else {

        box.classList.remove("available");
        box.classList.add("selected");

        selected.push(seatName);

    }

    calculate();

}

function calculate() {

    let subtotal = 0;

    selected.forEach(seat => {

        let row = seat.charAt(0);

        if (row <= "C") {
            subtotal += 350;
        }

        else if (row <= "F") {
            subtotal += 250;
        }

        else {
            subtotal += 150;
        }

    });

    let fee = selected.length * 25;

    let gst = (subtotal + fee) * 0.18;

    let total = subtotal + fee + gst;

    seatList.innerHTML = "Seats : " + selected.join(", ");

    subtotalTag.innerHTML = "Subtotal : ₹" + subtotal;

    feeTag.innerHTML = "Convenience Fee : ₹" + fee;

    gstTag.innerHTML = "GST : ₹" + gst.toFixed(0);

    totalTag.innerHTML = "Total : ₹" + total.toFixed(0);

}

function holdSeats() {

    if (selected.length == 0) {
        alert("Please select at least one seat.");
        return;
    }

    document.querySelectorAll(".selected").forEach(seat => {

        seat.classList.remove("selected");
        seat.classList.add("held");

    });

    let time = 300;

    let interval = setInterval(() => {

        let min = Math.floor(time / 60);
        let sec = time % 60;

        timer.innerHTML =
            "Hold Time : " +
            min +
            ":" +
            (sec < 10 ? "0" + sec : sec);

        time--;

        if (time < 0) {

            clearInterval(interval);

            alert("Seat Hold Expired!");

            location.reload();

        }

    }, 1000);

}