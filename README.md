# Subscription Manager

A local-first, privacy-focused subscription tracker built with React, Vite, and TailwindCSS.

![Project Preview](https://via.placeholder.com/800x400?text=Subscription+Manager+Preview)

## Features
- **Dashboard Metrics**: Track monthly/annual costs and highest expenses.
- **Visualizations**: Cost distribution by category.
- **Smart Alerts**: Upcoming payment warnings and duplicate detection.
- **Local Storage**: Data persists in your browser (no cloud required).
- **Keyboard Shortcuts**: `Ctrl + N` to add a subscription.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173`.

## Docker Support

Run the application in a production-ready container:

```bash
docker-compose up --build -d
```
The app will be available at `http://localhost:3000`.

## Git & GitHub Setup

This project is initialized with Git. To push to GitHub:

1. Create a new repository on GitHub (do not initialize with README/license).
2. Run the following commands:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/repo-name.git
   git branch -M main
   git push -u origin main
   ```

## Tech Stack
- **Framework**: React + Vite
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **Icons**: Lucide React
