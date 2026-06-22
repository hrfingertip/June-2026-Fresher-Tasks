const RATES = {
    bike: {
        label: "Two-Wheeler",
        firstHour: 20,
        additionalHour: 15,
        dailyMax: 150
    },
    Car: {
        label: "Car",
        firstHour: 50,
        additionalHour: 30, 
        dailyMax: 400
    },
    suv: {
        label: "SUV/Large",
        firstHour: 70,
        additionalHour: 40,
        dailyMax: 500
    }
};

const GRACE_MINUTES = 15;

let selectedVehicle = "Car";

selectVehicle("Car");

function selectVehicle(type) {

    selectedVehicle = type;

    const rate = RATES[type];

    document.getElementById("rateCard").innerHTML = `
        ${rate.label}<br>
        First Hour ₹${rate.firstHour}<br>
        Each Extra Hour ₹${rate.additionalHour}<br>
        Daily Max ₹${rate.dailyMax}<br>
        Grace Period ${GRACE_MINUTES} Minutes
    `;
}

function calculateFee() {

    const entry = new Date(
        document.getElementById("entryDateTime").value
    );

    const exit = new Date(
        document.getElementById("exitDateTime").value
    );

    if (!entry || !exit || exit <= entry) {
        alert("Please enter valid date and time.");
        return;
    }

    const rate = RATES[selectedVehicle];

    const diffMs = exit - entry;

    const totalMinutes = Math.ceil(diffMs / (1000 * 60));

    const totalHours = totalMinutes / 60;

    const roundedHours = Math.ceil(totalHours);

    let fee = rate.firstHour;

    if (roundedHours > 1) {
        fee += (roundedHours - 1) * rate.additionalHour;
    }

    if (fee > rate.dailyMax) {
        fee = rate.dailyMax;
    }

    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;

    document.getElementById("feeAmount").innerText = fee;

    document.getElementById(
        "vehicleInfo"
    ).innerText = `${rate.label} - ${hours}h ${mins}m parked`;

    document.getElementById("breakdown").innerHTML = `
        Total Duration: ${hours}h ${mins}m <br>
        Billable Hours (rounded up): ${roundedHours} hrs <br>
        First Hour: ₹${rate.firstHour} <br>
        Extra Hours: ${(roundedHours - 1)} × ₹${rate.additionalHour}
        = ₹${Math.max(0,(roundedHours - 1) * rate.additionalHour)} <br>
        Daily Cap (${rate.dailyMax})
        ${fee === rate.dailyMax ? "Applied" : "Not Applied"} <br><br>

        <span class="total">
            Total Payable ₹${fee}
        </span>
    `;
}