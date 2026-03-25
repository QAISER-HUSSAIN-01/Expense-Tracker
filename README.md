# Expense Tracker

A mobile-first expense tracker built with React, Vite, and Tailwind CSS. The UI is fully styled with Tailwind and uses localStorage so transactions persist in the browser.

## Stack

- React
- Vite
- Tailwind CSS
- Lucide React

## Project Structure

```text
src/
  components/
    cards/
    charts/
    expenses/
    layout/
  data/
  hooks/
  utils/
  App.jsx
  index.css
  main.jsx
```

## Features

- Responsive mobile-first dashboard
- Balance, income, expense, and savings summary cards
- Monthly budget progress
- Category breakdown and spending trend visuals
- Add, filter, and delete transactions
- Browser localStorage persistence

## Run Locally

1. Install Node.js 18+.
2. Install dependencies:

```bash
npm install
```

3. Start the app:

```bash
npm run dev
```

## Free Deployment

This project is ready for free deployment on Vercel or Netlify.

### Vercel

1. Push the project to GitHub.
2. Sign in to [Vercel](https://vercel.com/) with GitHub.
3. Import the repository.
4. Vercel should auto-detect the project as Vite.
5. Confirm these settings if needed:

```text
Build Command: npm run build
Output Directory: dist
```

6. Deploy.

### Netlify

1. Push the project to GitHub.
2. Sign in to [Netlify](https://www.netlify.com/).
3. Add a new site from Git.
4. Use these build settings:

```text
Build Command: npm run build
Publish Directory: dist
```

5. Deploy.

## Deployment Notes

- The app stores data in browser localStorage.
- Each browser/device keeps its own separate transactions and budget.
- No backend or database is required for deployment.
