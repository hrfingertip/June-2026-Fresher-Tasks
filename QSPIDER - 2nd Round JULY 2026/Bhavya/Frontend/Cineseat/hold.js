let seats=JSON.parse(localStorage.getItem("selectedSeats"));

document.getElementById("seatNames").innerHTML=
"Seats : "+seats.join(",");

let time=300;

let interval=setInterval(function(){

let min=Math.floor(time/60);

let sec=time%60;

document.getElementById("timer").innerHTML=
min+":"+(sec<10?"0"+sec:sec);

time--;

if(time<0){

clearInterval(interval);

alert("Seat Hold Expired");

localStorage.removeItem("selectedSeats");

window.location="index.html";

}

},1000);


function confirmBooking(){

let booking={

reference:"CIN-S1-"+Math.floor(Math.random()*100000),

seats:seats,

amount:localStorage.getItem("total")

};

localStorage.setItem("booking",JSON.stringify(booking));

window.location="booking.html";

}
