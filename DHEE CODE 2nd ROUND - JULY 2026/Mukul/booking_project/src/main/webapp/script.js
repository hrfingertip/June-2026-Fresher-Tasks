let seats=document.querySelectorAll(".seat");
let seatInput=document.getElementById("seats");
let totalInput=document.getElementById("total");
let selected=[];
const ticketPrice=250;
seats.forEach(function(btn){
    btn.addEventListener("click",function(){
        btn.classList.toggle("selected");
        selected=[];
        document.querySelectorAll(".selected").forEach(function(s){
            selected.push(s.innerHTML);
        });
        seatInput.value=selected.join(",");
        totalInput.value=selected.length*ticketPrice;
    });
});