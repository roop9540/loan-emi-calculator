import React, { useId, useState } from 'react';
import { estimateLoan } from './loan';
import './style.css';

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

function Field({ label, unit, value, onChange, error }) {
  const id = useId();
  return (
    <div className="emi-field">
      <label htmlFor={id}>{label}</label>
      <div className="emi-input">
        <input id={id} type="number" step="any" value={value}
          aria-invalid={Boolean(error)} aria-describedby={error ? id + '-error' : undefined}
          onChange={event => onChange(event.target.value)} />
        <span aria-hidden="true">{unit}</span>
      </div>
      {error && <small id={id + '-error'}>{error}</small>}
    </div>
  );
}

export default function EmiCalculator() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [months, setMonths] = useState('60');
  const { errors, emi, interest } = estimateLoan(amount, rate, months);

  return (
    <article className="emi">
      <h1>Loan EMI calculator</h1>
      <div className="emi-grid">
        <div>
          <Field label="Loan amount (INR)" unit="₹" value={amount} onChange={setAmount} error={errors.amount} />
          <Field label="Annual interest rate (%)" unit="%" value={rate} onChange={setRate} error={errors.rate} />
          <Field label="Tenure (months)" unit="months" value={months} onChange={setMonths} error={errors.months} />
        </div>
        <section className="emi-result" aria-live="polite" aria-atomic="true">
          <h2>Monthly EMI</h2>
          <strong>{emi === undefined ? '—' : money.format(emi)}</strong>
          <hr />
          <h2>Total interest</h2>
          <b>{interest === undefined ? '—' : money.format(interest)}</b>
        </section>
      </div>
    </article>
  );
}
