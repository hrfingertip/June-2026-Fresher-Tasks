let booking=JSON.parse(localStorage.getItem("booking"));

let ticket=document.getElementById("ticket");

ticket.innerHTML=`

<h2>Reference : ${booking.reference}</h2>

<h3>Seats : ${booking.seats.join(",")}</h3>

<h3>Total : ₹${booking.amount}</h3>

`;

function cancelBooking(){

let fee=50;

let refund=booking.amount-fee;

alert(

"Booking Cancelled\n\nRefund : ₹"+refund

);

localStorage.removeItem("booking");

localStorage.removeItem("selectedSeats");

window.location="index.html";

}



