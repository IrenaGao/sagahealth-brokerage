# SagaHealth Brokerage Mobile App

A React Native Expo mobile application for managing HSA (Health Savings Account) balances, investments, lending, and spending.

## Features

- **HSA Balance Dashboard**: View total balance, contribution limits, and quick action buttons
- **Investing Section**: Track portfolio performance, view holdings, and interactive charts
- **Lending Section**: Manage credit lines with draw and repay functionality
- **Spending Section**: View recent health-related transactions
- **Bottom Navigation**: Easy navigation between main sections

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (will be installed automatically)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Run on your device:
   - **iOS**: Press `i` in the terminal or scan the QR code with the Expo Go app
   - **Android**: Press `a` in the terminal or scan the QR code with the Expo Go app
   - **Web**: Press `w` in the terminal

## Project Structure

```
sagahealth-brokerage/
├── App.js                 # Main app entry point
├── src/
│   ├── screens/
│   │   └── DashboardScreen.js    # Main dashboard screen
│   └── components/
│       ├── HSABalanceSection.js  # HSA balance and contributions
│       ├── InvestingSection.js   # Portfolio and holdings
│       ├── LendingSection.js     # Credit line management
│       ├── SpendingSection.js    # Transaction list
│       └── BottomNavigation.js   # Bottom navigation bar
└── package.json
```

## Design

The app features a clean, modern design with:
- White background
- Green accent color (#22C55E)
- Responsive layout for mobile devices
- Smooth scrolling and touch interactions

## Technologies Used

- React Native
- Expo
- React Native Vector Icons


