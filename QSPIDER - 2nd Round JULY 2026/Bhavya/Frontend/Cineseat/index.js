const rows = ["A","B","C","D","E","F","G","H"];

const seatContainer = document.getElementById("seats");

const price = 150;

let selected = [];

let booked = ["A2","C4","G5"];

let blocked = ["D3","F6"];

for(let r=0;r<rows.length;r++){

    for(let i=1;i<=8;i++){

        let seatName = rows[r]+i;

        let seat = document.createElement("div");

        seat.className="seat";

        seat.innerHTML=rows[r]+i;

        if(booked.includes(seatName)){
            seat.classList.add("booked");
        }

        if(blocked.includes(seatName)){
            seat.classList.add("blocked");
        }

        seat.onclick=function(){

            if(booked.includes(seatName)) return;

            if(blocked.includes(seatName)) return;

            if(selected.includes(seatName)){

                selected=selected.filter(s=>s!=seatName);

                seat.classList.remove("selected");

            }else{

                selected.push(seatName);

                seat.classList.add("selected");

            }

            updatePrice();

        }

        seatContainer.appendChild(seat);
    
        
        

    }

}

function updatePrice(){

    document.getElementById("seatList").innerHTML=
    selected.length==0?"None":selected.join(",");

    document.getElementById("price").innerHTML=
    selected.length*price;

}

function goNext(){

    if(selected.length==0){

        alert("Select Seats");

        return;

    }

    localStorage.setItem("selectedSeats",JSON.stringify(selected));

    localStorage.setItem("total",selected.length*price);

    window.location="hold.html";

    // 

}
