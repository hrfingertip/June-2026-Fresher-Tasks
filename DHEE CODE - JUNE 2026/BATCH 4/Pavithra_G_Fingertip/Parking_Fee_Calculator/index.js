const RATES = {
  bike: { label: 'Two-Wheeler', firstHour: 20, additionalHour: 15, dailyMax: 150 },
  car: { label: 'Car', firstHour: 50, additionalHour: 30, dailyMax: 400 },
  suv: { label: 'SUV/Large', firstHour: 70, additionalHour: 40, dailyMax: 500 }
};

const GRACE_MINUTES = 15;

const vehicleButtons = document.querySelectorAll('.vehicle-btn');
const entryInput = document.getElementById('entry-time');
const exitInput = document.getElementById('exit-time');

const rateTitle = document.getElementById('rate-title');
const firstHourRate = document.getElementById('first-hour-rate');
const extraHourRate = document.getElementById('extra-hour-rate');
const dailyMaxRate = document.getElementById('daily-max-rate');

const feeTotal = document.getElementById('fee-total');
const feeContext = document.getElementById('fee-context');
const durationText = document.getElementById('duration-text');
const billableText = document.getElementById('billable-text');
const firstHourText = document.getElementById('first-hour-text');
const extraHoursText = document.getElementById('extra-hours-text');
const capText = document.getElementById('cap-text');
const errorMessage = document.getElementById('error-message');

let selectedVehicle = 'bike';

function pad(value) {
  return String(value).padStart(2, '0');
}

function formatDateTimeLocal(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

function formatCurrency(amount) {
  return `₹${amount}`;
}

function resetResults() {
  feeTotal.textContent = '₹0';
  feeContext.textContent = 'Choose entry and exit times to see the fee.';
  durationText.textContent = '0h 0m';
  billableText.textContent = '0 hrs';
  firstHourText.textContent = formatCurrency(0);
  extraHoursText.textContent = formatCurrency(0);
  capText.textContent = 'Not Applied';
}

function setVehicle(vehicle) {
  selectedVehicle = vehicle;
  vehicleButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.vehicle === vehicle);
  });

  const rate = RATES[vehicle];
  rateTitle.textContent = `${rate.label} Rate Card`;
  firstHourRate.textContent = formatCurrency(rate.firstHour);
  extraHourRate.textContent = formatCurrency(rate.additionalHour);
  dailyMaxRate.textContent = formatCurrency(rate.dailyMax);

  calculateFee();
}

function calculateFee() {
  const entryDate = new Date(entryInput.value);
  const exitDate = new Date(exitInput.value);

  errorMessage.textContent = '';
  resetResults();

  if (!entryInput.value || !exitInput.value || Number.isNaN(entryDate.getTime()) || Number.isNaN(exitDate.getTime())) {
    return;
  }

  if (exitDate <= entryDate) {
    errorMessage.textContent = 'Exit time must be after entry time.';
    feeContext.textContent = 'Invalid time range.';
    return;
  }

  const totalMinutes = Math.floor((exitDate - entryDate) / 60000);
  const rate = RATES[selectedVehicle];

  if (totalMinutes <= GRACE_MINUTES) {
    feeTotal.textContent = formatCurrency(0);
    feeContext.textContent = `${rate.label} - Grace period applied.`;
    durationText.textContent = formatDuration(totalMinutes);
    return;
  }

  const billableHours = Math.ceil(totalMinutes / 60);
  const firstHourCharge = rate.firstHour;
  const extraHoursCharge = Math.max(0, billableHours - 1) * rate.additionalHour;
  let totalFee = firstHourCharge + extraHoursCharge;
  const wasCapped = totalFee > rate.dailyMax;
  totalFee = Math.min(totalFee, rate.dailyMax);

  feeTotal.textContent = formatCurrency(totalFee);
  feeContext.textContent = `${rate.label} - ${formatDuration(totalMinutes)} parked`;
  durationText.textContent = formatDuration(totalMinutes);
  billableText.textContent = `${billableHours} hrs`;
  firstHourText.textContent = formatCurrency(firstHourCharge);
  extraHoursText.textContent = formatCurrency(extraHoursCharge);
  capText.textContent = wasCapped ? 'Applied' : 'Not Applied';
}

vehicleButtons.forEach((button) => {
  button.addEventListener('click', () => setVehicle(button.dataset.vehicle));
});

entryInput.addEventListener('input', calculateFee);
exitInput.addEventListener('input', calculateFee);

const now = new Date();
const defaultEntry = new Date(now.getTime() - 60 * 60 * 1000);
const defaultExit = new Date(now.getTime() + 2 * 60 * 60 * 1000);

entryInput.value = formatDateTimeLocal(defaultEntry);
exitInput.value = formatDateTimeLocal(defaultExit);

setVehicle('bike');
