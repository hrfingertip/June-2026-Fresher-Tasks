var vehicleType = 'twoWheeler';
var vehicleButtons = document.getElementsByClassName('vehicle-button');
var exitInput = document.getElementById('exit-time');
var entryInput = document.getElementById('entry-time');
var errorMessage = document.getElementById('error-message');
var rateTitle = document.getElementById('rate-title');
var rateDetail = document.getElementById('rate-detail');
var feeAmount = document.getElementById('fee-amount');
var calculateButton = document.getElementById('calculate');
var summaryText = document.getElementById('summary-text');
var billableHoursText = document.getElementById('billable-hours');
var totalDuration = document.getElementById('total-duration');
var firstHourText = document.getElementById('first-hour');
var extraHoursText = document.getElementById('extra-hours');
var dailyCapText = document.getElementById('daily-cap');
var graceText = document.getElementById('grace-text');
var totalFeeText = document.getElementById('total-fee');

var rateLabel = '';
var firstHour = 0;
var additionalHour = 0;
var dailyMax = 0;

function setVehicleType(type) {
    vehicleType = type;
    if (type === 'twoWheeler') {
        rateLabel = 'Two-wheeler';
        firstHour = 20;
        additionalHour = 15;
        dailyMax = 150;
    } else if (type === 'car') {
        rateLabel = 'Car';
        firstHour = 50;
        additionalHour = 30;
        dailyMax = 400;
    } else if (type === 'suv') {
        rateLabel = 'SUV/Large';
        firstHour = 70;
        additionalHour = 70;
        dailyMax = 500;
    }
}

function updateRateCard() {
    rateTitle.innerText = rateLabel + ' Rate Card';
    rateDetail.innerText = 'First hour $' + firstHour + ', additional hour $' + additionalHour + ', daily max $' + dailyMax + '.';
}

function setActiveVehicle(clickedButton) {
    for (var i = 0; i < vehicleButtons.length; i++) {
        var button = vehicleButtons[i];
        if (button === clickedButton) {
            button.className = 'vehicle-button active';
        } else {
            button.className = 'vehicle-button';
        }
    }
}

function showError(message) {
    errorMessage.innerText = message;
    errorMessage.style.display = 'block';
}

function clearError() {
    errorMessage.innerText = '';
    errorMessage.style.display = 'none';
}

function formatDuration(minutes) {
    var hours = Math.floor(minutes / 60);
    var mins = minutes % 60;
    return hours + 'h ' + mins + 'm';
}

function updateSummary(text) {
    summaryText.innerText = text;
}

function resetBreakdown() {
    feeAmount.innerText = '$0';
    totalDuration.innerText = '0h 0m';
    billableHoursText.innerText = '0 hrs';
    firstHourText.innerText = '$0';
    extraHoursText.innerText = '$0';
    dailyCapText.innerText = 'Not applied';
    totalFeeText.innerText = '$0';
    graceText.innerText = 'Grace period not used.';
}

function calculateFee() {
    clearError();

    var entryValue = entryInput.value;
    var exitValue = exitInput.value;

    if (entryValue === '' || exitValue === '') {
        showError('Please choose both entry and exit date/time.');
        return;
    }

    var entryDate = new Date(entryValue);
    var exitDate = new Date(exitValue);

    if (isNaN(entryDate.getTime()) || isNaN(exitDate.getTime())) {
        showError('Invalid date/time format.');
        return;
    }

    if (exitDate <= entryDate) {
        showError('Exit time must be after entry time. No fee is calculated.');
        updateSummary('Invalid duration');
        resetBreakdown();
        return;
    }

    var durationMinutes = Math.round((exitDate - entryDate) / 60000);
    var durationText = formatDuration(durationMinutes);

    var billableHours = 0;
    var fee = 0;
    var extraFee = 0;
    var capApplied = false;
    var graceNote = 'Grace period not used.';

    if (durationMinutes <= 15) {
        billableHours = 0;
        fee = 0;
        graceNote = 'Grace period used; parking fee is $0.';
    } else {
        billableHours = Math.floor(durationMinutes /60 );
        if (durationMinutes % 60 !== 0) {
            billableHours = billableHours + 1;
        }
        if (billableHours < 1) {
            billableHours = 1;
        }
        if (billableHours > 1) {
            extraFee = (billableHours - 1) * additionalHour;
        } else {
            extraFee = 0;
        }
        fee = firstHour + extraFee;
    }

    var totalFee = fee;
    if (totalFee > dailyMax) {
        totalFee = dailyMax;
        capApplied = true;
    }

    feeAmount.innerText = '$' + totalFee;
    updateSummary(rateLabel + ' · ' + durationText + ' parked');
    totalDuration.innerText = durationText;
    billableHoursText.innerText = billableHours + ' hrs';
    if (durationMinutes <= 15) {
        firstHourText.innerText = '$0';
        extraHoursText.innerText = '$0';
    } else {
        firstHourText.innerText = '$' + firstHour;
        extraHoursText.innerText = (billableHours - 1) + ' x $' + additionalHour + ' = $' + extraFee;
    }
    if (capApplied) {
        dailyCapText.innerText = 'Applied ($' + dailyMax + ')';
    } else {
        dailyCapText.innerText = 'Not applied';
    }
    totalFeeText.innerText = '$' + totalFee;
    graceText.innerText = graceNote;
}

function init() {
    setVehicleType(vehicleType);
    for (var i = 0; i < vehicleButtons.length; i++) {
        var button = vehicleButtons[i];
        button.addEventListener('click', function () {
            var type = this.getAttribute('data-type');
            setVehicleType(type);
            setActiveVehicle(this);
            updateRateCard();
            clearError();
        });
    }

    calculateButton.addEventListener('click', calculateFee);
    updateRateCard();
    resetBreakdown();
}

init();
