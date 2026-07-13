# FinTrack // Personal Finance Dashboard

FinTrack is a responsive, single-page personal finance application built with clean semantic HTML5, modern CSS variables, and Vanilla JavaScript (ES6+). It provides real-time income and expense tracking with local storage persistence and interactive visual breakdown analytics.

## 🚀 Live Demo

Check out the live deployment here: **[Your Live GitHub Pages Link Goes Here]**

---

## ✨ Features

- **Real-Time Financial Metrics:** Instantly calculates and updates your Total Balance, Total Income, and Total Expenses as entries are altered.
- **Dynamic Ledger Interface:** Add or delete transactions effortlessly with automatic view updates (CRUD workflow).
- **Data Persistence:** Automatically serializes and saves data to the browser's `localStorage` context so financial records are retained across refreshes.
- **Visual Analytics Dashboard:** Integrates a reactive `Chart.js` doughnut chart that aggregates absolute expense distributions across specific spending categories.
- **Clean Aesthetic:** Modern, minimalist user interface utilizing flexible grid alignments, native custom properties for lightning-fast styling alterations, and crisp accessibility-first semantic tags.

---

## 🛠️ Built With

- **HTML5:** Semantic document scaffolding.
- **CSS3:** Custom responsive layout structures powered by CSS Grid, Flexbox, and Theme Variables.
- **JavaScript (ES6+):** Pure functional state management, data filtering via map/reduce wrappers, and native browser storage synchronization.
- **Chart.js:** Light, high-performance canvas component charting engine injected via an open CDN.

---

## 📁 Project Architecture

```text
personal-finance-tracker/
│
├── index.html          # Application markup structure
├── styles.css          # Modern typography rules and styling sheets
└── app.js              # Application state tracking, mathematical reductions, and chart injection
