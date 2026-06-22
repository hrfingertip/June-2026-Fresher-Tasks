let vehicleType = "car"; 
let rates = {
    bike: { firstHour: 20, extraHour: 10, dailyCap: 100 },
    car: { firstHour: 40, extraHour: 20, dailyCap: 400 },
    suv: { firstHour: 60, extraHour: 30, dailyCap: 600 }
};

function bike() {
    event.preventDefault();
    vehicleType = "bike";
    document.getElementById("vehicleName").innerText = "Two-Wheeler";
}
function car() {
    event.preventDefault();
    vehicleType = "car";
    document.getElementById("vehicleName").innerText = "Four-Wheeler";
}
function suv() {
    event.preventDefault();
    vehicleType = "suv";
    document.getElementById("vehicleName").innerText = "SUV";
}

function calculateFee() {
    let entry = new Date(document.getElementById("time1").value);
    let exit = new Date(document.getElementById("time2").value);

    if (!entry || !exit || exit <= entry) {
        alert("Please enter valid entry and exit times");
        return;
    }

    let diffMinutes = (exit - entry) / (1000 * 60);
    let rate = rates[vehicleType];

    if (diffMinutes <= 15) {
        document.getElementById("amount").innerText = "0rs (within grace)";
        document.getElementById("grace").innerText = "Grace period used";
        return;
    } else {
        document.getElementById("grace").innerText = "Grace period not used";
    }

    let diffHours = Math.ceil(diffMinutes / 60);
    let total = rate.firstHour;
    let extra = 0;

    if (diffHours > 1) {
        extra = (diffHours - 1) * rate.extraHour;
        total += extra;
    }

    let capApplied = "No";
    if (total > rate.dailyCap) {
        total = rate.dailyCap;
        capApplied = "Yes";
    }

    document.getElementById("amount").innerText = total + "rs";
    
    document.getElementById("total").innerText = total + "rs";
    document.getElementById("duration").innerText = "Total duration: " + diffHours + " hrs";
    document.getElementById("billable").innerText = "Billable hours: " + diffHours;
    document.getElementById("firstHour").innerText = "First hour: " + rate.firstHour + "rs";
    document.getElementById("extraHour").innerText = "Extra hours: " + extra + "rs";
    document.getElementById("cap").innerText = "Daily cap applied: " + capApplied;
}
