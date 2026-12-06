# Loan EMI Calculator

A responsive loan EMI calculator built with **React** and **Vite**.

## Features

- Inputs for loan amount, annual interest rate, and tenure in years
- Input validation with clear error messages
- Calculates monthly EMI, total interest, total repayment, and number of monthly payments
- Handles a 0% interest rate
- Responsive layout for desktop and mobile
- INR currency formatting

## Formula

For a monthly interest rate greater than zero:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

Where:
- `P` = principal loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = total number of monthly payments

When the interest rate is 0%, EMI is `P / n`.
