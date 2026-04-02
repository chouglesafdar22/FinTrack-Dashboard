# FinTrack Dashboard

A responsive **Finance Dashboard UI** built using **Next.js (JavaScript)**, **Tailwind CSS**, and **Recharts**.  
This project was created as part of a **Frontend Developer Internship Assignment**.

---

## Features

- **Dashboard Overview**
  - Total Balance
  - Total Income
  - Total Expenses

- **Charts & Visualizations**
  - Balance Trend (Time-based chart)
  - Expense Breakdown (Category-based chart)

- **Transactions Management**
  - View all transactions
  - Search transactions
  - Filter by type
  - Sort by latest, oldest, high to low, low to high

- **Role-Based UI**
  - **Viewer** → Can only view dashboard and transactions
  - **Admin** → Can add transactions

- **Insights Section**
  - Top Spending Category
  - Biggest Expense
  - Total Transactions

- **State Management**
  - Built using **React Context API**

- **Persistence**
  - Transactions are stored using **LocalStorage**

- **Responsive Design**
  - Works across desktop and mobile devices

---

## Tech Stack

- **Next.js (JavaScript)**
- **React**
- **Tailwind CSS**
- **Recharts**
- **Context API**
- **LocalStorage**

---

## Folder Structure

```bash
src/
 ┣ app/
 ┃ ┣ globals.css
 ┃ ┣ layout.js
 ┃ ┗ page.js
 ┣ components/
 ┃ ┣ Navbar.jsx
 ┃ ┣ RoleSwitcher.jsx
 ┃ ┣ SummaryCards.jsx
 ┃ ┣ Filters.jsx
 ┃ ┣ EmptyState.jsx
 ┃ ┣ Insights.jsx
 ┃ ┣ TransactionTable.jsx
 ┃ ┣ AddTransactionModal.jsx
 ┃ ┗ charts/
 ┃    ┣ BalanceTrendChart.jsx
 ┃    ┗ ExpenseCategoryChart.jsx
 ┣ context/
 ┃ ┗ FinanceContext.jsx
 ┣ data/
 ┃ ┗ transactions.js
 ┣ utils/
 ┃ ┗ calculations.js
```
## Setup Instructions

### Clone Repository
    git clone https://github.com/chouglesafdar22/FinTrack-Dashboard.git

### Move into the project folder
    cd FinTrack-Dashboard

### Install dependencies
    npm install

### Run development server
    npm run dev

### Open in browser
    http://localhost:3000

## Vercel Deployed Link
    [Live Demo](https://fin-track-dashboard.vercel.app/)

## Technical Decisions

### Why Next.js?

I used Next.js with JavaScript because it provides a clean React-based structure, easy project organization, and good scalability while keeping the development workflow simple.

### Why Context API?

I used Context API to avoid prop drilling and manage shared state such as:

- **transactions**
- **role**
- **search**
- **filters**
- **sorting**

### Why Recharts?

I used Recharts because it is lightweight, easy to integrate with React, and works well for dashboard-style data visualizations.

### Why LocalStorage?

I used LocalStorage to persist transactions after refresh and improve the realism of the app without adding a backend.

## Assumptions

- **This project uses mock/static transaction data as allowed in the assignment.**
- **No backend or database is used.**
- **Add Transaction is available only for Admin role.**
- **Edit/Delete functionality was intentionally kept minimal to maintain clarity and focus on core requirements.**
- **The balance trend chart currently uses mock monthly summary data for visual demonstration.**

## Author
   **By Safdar Chougle**
