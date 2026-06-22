let bike=document.getElementById("bike")
    let car=document.getElementById("car")
    let suv=document.getElementById("suv")

function selectCar() {
    
    car.style.background="black" ;
    car.style.color="white"

    
}
function selectBike() {
    
    bike.style.background="black" ;
    bike.style.color="white"

    
}
function selectSuv() {
    
    suv.style.background="black" ;
    suv.style.color="white"

    
}

function totalHour() {
    let entry = document.getElementById("entry")
    let exit = document.getElementById("exit")

    let totalHour=0;

    totalHour=exit-entry
}