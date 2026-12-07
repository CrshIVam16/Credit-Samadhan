// 1. Grab DOM elements
const amountInput = document.getElementById("amountInput");
const amountSlider = document.getElementById("amountSlider");
const rateInput = document.getElementById("rateInput");
const rateSlider = document.getElementById("rateSlider");
const tenureInput = document.getElementById("tenureInput");
const tenureSlider = document.getElementById("tenureSlider");

const btnYears = document.getElementById("btnYears");
const btnMonths = document.getElementById("btnMonths");

const emiOutput = document.getElementById("emiOutput");
const principalOutput = document.getElementById("principalOutput");
const interestOutput = document.getElementById("interestOutput");
const totalOutput = document.getElementById("totalOutput");

let isYears = true;

// 2. Helper to format numbers in Indian Rupees (e.g., ₹2,00,000)
function formatINR(num) {
  return "₹" + Math.round(num).toLocaleString("en-IN");
}

// 3. Core EMI Calculation
function calculateEMI() {
  const P = Math.max(0, parseFloat(amountInput.value) || 0);
  const annualRate = Math.max(0, parseFloat(rateInput.value) || 0);
  const rawTenure = Math.max(1, parseInt(tenureInput.value, 10) || 1);

  const N = isYears ? rawTenure * 12 : rawTenure; // Total months
  const R = annualRate / 12 / 100; // Monthly interest rate

  let emi = 0;
  if (P > 0) {
    if (R === 0) {
      emi = P / N; // Handle 0% interest cleanly
    } else {
      const factor = Math.pow(1 + R, N);
      emi = (P * R * factor) / (factor - 1);
    }
  }

  const totalPayable = emi * N;
  const totalInterest = Math.max(0, totalPayable - P);

  emiOutput.textContent = formatINR(emi);
  principalOutput.textContent = formatINR(P);
  interestOutput.textContent = formatINR(totalInterest);
  totalOutput.textContent = formatINR(totalPayable);
}

// 4. Sync number input and slider in both directions
function syncControls(input, slider) {
  input.addEventListener("input", () => {
    slider.value = input.value;
    calculateEMI();
  });
  slider.addEventListener("input", () => {
    input.value = slider.value;
    calculateEMI();
  });
}

syncControls(amountInput, amountSlider);
syncControls(rateInput, rateSlider);
syncControls(tenureInput, tenureSlider);

// 5. Switch between Years and Months
btnYears.addEventListener("click", () => {
  if (isYears) return;
  isYears = true;
  btnYears.classList.add("active");
  btnMonths.classList.remove("active");

  const years = Math.max(1, Math.round(tenureInput.value / 12));
  tenureInput.max = tenureSlider.max = 30;
  tenureInput.value = tenureSlider.value = years;
  calculateEMI();
});

btnMonths.addEventListener("click", () => {
  if (!isYears) return;
  isYears = false;
  btnMonths.classList.add("active");
  btnYears.classList.remove("active");

  const months = Math.min(360, tenureInput.value * 12);
  tenureInput.max = tenureSlider.max = 360;
  tenureInput.value = tenureSlider.value = months;
  calculateEMI();
});

// Run once on page load
calculateEMI();