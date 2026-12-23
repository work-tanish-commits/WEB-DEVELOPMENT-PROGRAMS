import { calculateInterest } from "./interest.js";
import { displayResult } from "./display.js";

const principalInput = document.getElementById("principal");
const rateInput = document.getElementById("rate");
const timeInput = document.getElementById("time");
const result = document.getElementById("result");
const calculateButton = document.getElementById("calculate");

calculateButton.addEventListener("click", () => {
  const principal = Number(principalInput.value);
  const rate = Number(rateInput.value);
  const time = Number(timeInput.value);

  if (!principalInput.value || !rateInput.value || !timeInput.value ||
      !Number.isFinite(principal + rate + time) || principal < 0 || rate < 0 || time < 0) {
    result.textContent = "Please enter valid, non-negative values in all fields.";
    return;
  }
  const interest = calculateInterest(principal, rate, time);
  displayResult(result, principal, interest);
});
