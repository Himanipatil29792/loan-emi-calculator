import React, { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, tenureMonths) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) return principal / tenureMonths;

  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [errors, setErrors] = useState({});

  const result = useMemo(() => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      return null;
    }

    const months = years * 12;
    const emi = calculateEmi(principal, annualRate, months);
    const totalPayment = emi * months;

    return {
      emi,
      totalPayment,
      totalInterest: totalPayment - principal,
      months,
    };
  }, [amount, rate, tenure]);

  function validate() {
    const nextErrors = {};
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (amount.trim() === "" || !Number.isFinite(principal) || principal <= 0) {
      nextErrors.amount = "Enter a loan amount greater than 0.";
    }
    if (rate.trim() === "" || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      nextErrors.rate = "Enter an annual interest rate between 0 and 100%.";
    }
    if (tenure.trim() === "" || !Number.isFinite(years) || years <= 0 || years > 30) {
      nextErrors.tenure = "Enter a tenure greater than 0 and up to 30 years.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    validate();
  }

  function updateValue(setter, key, value) {
    setter(value);
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: "" }));
  }

  return (
    <main className="page-shell">
      <section className="calculator">
        <div className="intro">
          <div className="eyebrow">PERSONAL FINANCE EMI TOOL</div>
          <h1>Loan EMI Calculator</h1>
          <p>Plan your monthly payments and understand the total cost of your loan.</p>
        </div>

        <div className="calculator-grid">
          <form className="form-panel" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="amount">Loan amount (₹)</label>
              <input
                id="amount"
                type="number"
                min="1"
                step="1000"
                inputMode="decimal"
                value={amount}
                onChange={(event) => updateValue(setAmount, "amount", event.target.value)}
                onBlur={validate}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? "amount-error" : undefined}
              />
              {errors.amount && <span className="error" id="amount-error">{errors.amount}</span>}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate (%)</label>
              <input
                id="rate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                inputMode="decimal"
                value={rate}
                onChange={(event) => updateValue(setRate, "rate", event.target.value)}
                onBlur={validate}
                aria-invalid={Boolean(errors.rate)}
                aria-describedby={errors.rate ? "rate-error" : undefined}
              />
              {errors.rate && <span className="error" id="rate-error">{errors.rate}</span>}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure (years)</label>
              <input
                id="tenure"
                type="number"
                min="0.08"
                max="30"
                step="0.5"
                inputMode="decimal"
                value={tenure}
                onChange={(event) => updateValue(setTenure, "tenure", event.target.value)}
                onBlur={validate}
                aria-invalid={Boolean(errors.tenure)}
                aria-describedby={errors.tenure ? "tenure-error" : undefined}
              />
              {errors.tenure && <span className="error" id="tenure-error">{errors.tenure}</span>}
            </div>

            <button type="submit">Calculate EMI</button>
          </form>

          <section className="result-panel" aria-live="polite" aria-label="EMI calculation results">
            <div className="result-label">YOUR MONTHLY EMI</div>
            <div className="emi-value">
              {result ? currency.format(result.emi) : "—"}
            </div>
            <div className="result-divider" />
            <div className="result-row">
              <span>Principal amount</span>
              <strong>{result ? currency.format(Number(amount)) : "—"}</strong>
            </div>
            <div className="result-row">
              <span>Total interest</span>
              <strong>{result ? currency.format(result.totalInterest) : "—"}</strong>
            </div>
            <div className="result-row">
              <span>Total payment</span>
              <strong>{result ? currency.format(result.totalPayment) : "—"}</strong>
            </div>
            <div className="result-row">
              <span>Number of payments</span>
              <strong>{result ? `${result.months} months` : "—"}</strong>
            </div>
          </section>
        </div>
      </section>
      <footer>@copyright 2026. Designed & Developed by <strong> Himani Patil</strong></footer>
    </main>
  );
}