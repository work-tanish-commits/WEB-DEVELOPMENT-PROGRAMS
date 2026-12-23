// Module 2: result display logic
export const displayResult = (element, principal, interest) => {
  element.textContent = `Principal: ₹${principal.toFixed(2)} | Simple Interest: ₹${interest.toFixed(2)} | Total Amount: ₹${(principal + interest).toFixed(2)}`;
};
