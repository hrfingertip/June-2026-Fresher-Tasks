function calculateFee() {

    let vehicle = document.getElementById("vehicle").value;
    let hours = document.getElementById("hours").value;

    let fee = 0;

    if (vehicle == "Two Wheeler") {
        fee = hours * 10;
    }
    else if (vehicle == "Car") {
        fee = hours * 20;
    }
    else if (vehicle == "SUV") {
        fee = hours * 30;
    }

    document.getElementById("result").innerHTML =
        "Total Parking Fee = ₹" + fee;
}