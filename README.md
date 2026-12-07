# 🧮 Loan EMI Calculator

A clean, responsive Loan EMI Calculator built with vanilla **HTML, CSS, and JavaScript** for the **Credit Samadhaan** Software Development Intern (Stage 2) assessment.

![alt text](image.png)

🔗  [**Live Demo**](https://crshivam16.github.io/Credit-Samadhan/)

## Features
- **Instant EMI Calculation:** Computes Monthly EMI, Principal Amount, Total Interest, and Total Payable in real time.
- **Synced Inputs & Sliders:** Supports both direct numeric entry and interactive range sliders.
- **Flexible Tenure Toggle:** Seamlessly switches between **Years** and **Months** with automatic value conversion.
- **Indian Currency Formatting:** Formats all values in Indian Rupees (`₹`) using `en-IN` locale grouping (lakhs/crores).
- **Edge-Case Handling:** Gracefully handles `0%` interest loans (`P / N`) and invalid/empty inputs without errors.

## Formula Used
Standard reducing-balance EMI formula:

$$\text{EMI} = \frac{P \times R \times (1 + R)^N}{(1 + R)^N - 1}$$

Where:
- **P** = Principal loan amount
- **R** = Monthly interest rate ($\text{Annual Rate} \div 12 \div 100$)
- **N** = Loan tenure in months

## Project Structure
```text
├── index.html   # Page layout and form controls
├── style.css    # Responsive styling and fintech color palette
├── script.js    # EMI math, slider synchronization, and unit toggle logic
└── README.md    # Project documentation