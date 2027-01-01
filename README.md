# Personal Finance Manager (MERN)

A personal-use expense and income tracker built with React + Vite, Express, MongoDB, and JWT.

## Features
- Register/login with JWT
- Dashboard totals: income, expenses, balance, savings
- Add, edit, delete income and expense transactions
- Category and date filtering
- Monthly budget with over-budget warning
- Savings goal (target and current savings)
- Monthly reports and category breakdown
- Responsive UI and dark mode
- CSV export of transactions

## Requirements
- Node.js 18+ (20+ recommended)
- MongoDB Atlas account (or local MongoDB)
- GitHub account for deployment (optional)

## 1. Run locally

### Backend
```bash
cd server
copy .env.example .env
```
Open `server/.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.

```bash
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.

### Frontend
Open a second terminal:
```bash
cd client
copy .env.example .env
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

Open `http://localhost:5173`, register your account, then start entering transactions.

## 2. MongoDB Atlas setup
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and password.
3. In Network Access, allow your current IP for local development.
4. Click Connect -> Drivers and copy the connection string.
5. Replace `<username>`, `<password>`, and database name in `server/.env`.
6. Never upload `.env` files to GitHub.

## 3. Deploy live

### Backend on Render
1. Push this project to GitHub.
2. Create a **Web Service** on https://render.com and select the repository.
3. Set **Root Directory** to `server`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add environment variables:
   - `MONGODB_URI` = your Atlas connection string
   - `JWT_SECRET` = a long random secret
   - `CLIENT_URL` = your deployed frontend URL (add after frontend deployment)
   - `NODE_ENV` = `production`
7. Deploy and copy the Render service URL, e.g. `https://your-api.onrender.com`.

### Frontend on Vercel
1. Create a project on https://vercel.com and import the same GitHub repository.
2. Set **Root Directory** to `client`.
3. Framework: Vite (usually detected automatically).
4. Add environment variable:
   - `VITE_API_URL` = `https://your-api.onrender.com/api`
5. Deploy.
6. Copy the Vercel URL and add it to Render's `CLIENT_URL` variable (comma-separated URLs are supported). Redeploy the backend.

## 4. Important deployment notes
- Render free services may sleep when idle; first request can take a little longer.
- Use a strong JWT secret and keep MongoDB credentials private.
- This project stores financial information. Use only your own account and do not share credentials.
- Configure Atlas Network Access appropriately. `0.0.0.0/0` is convenient but less restrictive; prefer adding the Render outbound IPs if your plan supports it.

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/transactions`
- `POST /api/transactions`
- `PUT /api/transactions/:id`
- `DELETE /api/transactions/:id`
- `GET /api/dashboard`
- `GET/PUT /api/settings`

## CSV export
Use the Export CSV button on the Transactions section. It exports the transactions currently loaded by the selected filter.
