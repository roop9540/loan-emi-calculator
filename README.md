# Loan EMI calculator

A reusable React component for a fixed-rate loan with equal monthly payments. Change the amount in rupees, annual interest rate, or tenure in months to update the estimate. Invalid entries show an error beside the field and clear the estimate.

[Try the live calculator](https://n25n6x.csb.app/) or open `calculator.html` directly in your browser.

## Run locally

With Node.js 22 or later installed, run `npm install`, then `npm start`. Open the local URL Vite prints. Use `npm run build` for a production build.

## Calculation

For principal P, monthly rate r (annual percentage divided by 1200), and term n, the EMI is P × r / (1 − (1 + r)⁻ⁿ). At 0% interest, divide P by n. Total interest is the sum of all payments minus P. The display rounds to paise after calculation. The estimate assumes payments at month-end and excludes fees.

For example, ₹1,20,000 at 12% for one month gives a payment of ₹1,21,200 and ₹1,200 in interest.

## Reuse

Copy `EmiCalculator.jsx`, `loan.js`, and `style.css` into a React project. Import the default `EmiCalculator` component and render `<EmiCalculator />`.
