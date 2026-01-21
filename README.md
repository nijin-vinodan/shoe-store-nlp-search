# Retail Product Discovery App

A modern, responsive e-commerce product discovery application built with React and Node.js. This application allows users to browse products, filter by brand/size, sort by price, and search for specific items.

## Features

- **Product Listing**: Efficient grid layout displaying product details (Image, Brand, Name, Price, Sizes).
- **Dynamic Filtering**:
  - Filter by **Brand** (dynamically populated from available products).
  - Filter by **Size**.
- **Search**: Real-time search by product name.
- **Sorting**: Sort products by price (Low to High, High to Low).
- **Responsive Design**: Optimized for different screen sizes (Mobile, Tablet, Desktop).
- **Mock Data**: Backend serves 100+ mock products from a JSON file (no database setup required).

## Tech Stack

- **Frontend**: React, TypeScript, Vite, CSS (Modules/Variables)
- **Backend**: Node.js, Express.js
- **Data**: JSON-based mock database

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Getting Started

### 1. Clone the repository
```bash
git clone <repository-url>
cd SemanticSearch
```

### 2. Setup and Run Backend
The backend runs on port 5000.

```bash
cd server
npm install
npm run dev   # Runs with nodemon (auto-restart)
# OR
npm start     # Runs with standard node
```
*You should see "Server running on port 5000" and "Total products read: 100".*

### 3. Setup and Run Frontend
The frontend runs on port 5173 (default Vite port).

Open a new terminal window:
```bash
cd client
npm install
npm run dev
```

### 4. Open the App
Open your browser and navigate to:
[http://localhost:5173](http://localhost:5173)

## Project Structure

```
SemanticSearch/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # UI Components (ProductCard, Filters, etc.)
│   │   ├── services/       # API integration (productService.ts)
│   │   ├── assets/         # Images and static files
│   │   └── App.css         # Global and component styles
│   └── package.json
│
└── server/                 # Node.js Backend
    ├── controllers/        # Request handlers
    ├── services/           # Business logic
    ├── routes/             # API route definitions
    ├── products.json       # Mock data source
    └── index.js            # Server entry point
```
