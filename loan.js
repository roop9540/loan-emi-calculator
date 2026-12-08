export function estimateLoan(amount, annualRate, months) {
  const errors = {};
  const principal = Number(amount);
  const rate = Number(annualRate);
  const term = Number(months);

  if (!Number.isFinite(principal) || principal <= 0 || principal > 1e12) {
    errors.amount = 'Enter an amount above ₹0 and up to ₹1 lakh crore.';
  }
  if (String(annualRate).trim() === '' || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    errors.rate = 'Enter an annual rate from 0 to 100%.';
  }
  if (!Number.isInteger(term) || term < 1 || term > 600) {
    errors.months = 'Enter a whole number from 1 to 600 months.';
  }
  if (Object.keys(errors).length > 0) return { errors };

  const monthlyRate = rate / 1200;
  let emi = principal / term;
  if (monthlyRate > 0) {
    // Compute 1 - (1 + monthlyRate)^(-term) accurately for small rates.
    const denominator = -Math.expm1(-term * Math.log1p(monthlyRate));
    emi = principal * (monthlyRate / denominator);
  }
  const interest = monthlyRate === 0 ? 0 : Math.max(0, emi * term - principal);
  return { errors, emi, interest };
}
