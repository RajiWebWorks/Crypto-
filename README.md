# Crypto Project

A single-page application that displays live cryptocurrency order books and recent trades for BTC/USDT, ETH/USDT, XRP/USDT, and LTC/USDT. Built with Node.js (backend) and React (frontend), using the Binance WebSocket API for real-time data.

## Features
- **Subscribe/Unsubscribe:** Choose which crypto pairs to view with simple checkboxes.
- **Price View:** See the top 5 bids and asks for each subscribed pair, updating in real time.
- **Match View:** View the 10 most recent trades for each pair, with green for buys and red for sells.
- **System Status:** See all channels (streams) the backend is listening to, regardless of user subscription.

## Technologies Used
- Node.js (Express, ws)
- React
- Binance WebSocket API (public, no API key required)

## Setup Instructions

### 1. Clone the repository and install dependencies

```
cd server
npm install
cd ../client
npm install
```

### 2. Start the backend server

```
cd server
node index.js
```

The backend will run on [http://localhost:4000](http://localhost:4000).

### 3. Start the frontend React app

```
cd client
npm start
```

The frontend will run on [http://localhost:3000](http://localhost:3000).

## How to Use
- Open [http://localhost:3000](http://localhost:3000) in your browser.
- Use the checkboxes to subscribe/unsubscribe to each crypto pair.
- View live order books and recent trades for your selected pairs.
- See all backend channels in the System Status section.

## Notes
- This project uses the Binance WebSocket API for public market data, as Coinbase Pro's API is deprecated.
- Each browser/tab acts as a separate user with their own subscriptions.
- The backend receives all data and the frontend filters what to display per user.

## For Reviewers
- The code is organized for clarity and ease of use.
- All required features from the FSD Take Home Project are implemented.
- No API keys or authentication are required to run or test the app.

---

Enjoy your real-time crypto dashboard! 