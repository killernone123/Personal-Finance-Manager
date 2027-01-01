# Setup Guide (Hinglish)

## Step 1: ZIP extract karo
ZIP ko extract karke `Personal-Finance-Manager` folder open karo.

## Step 2: MongoDB Atlas
1. MongoDB Atlas par free cluster banao.
2. Database Access me username/password banao.
3. Network Access me apna current IP allow karo.
4. Connect -> Drivers se connection string copy karo.
5. `server/.env.example` ki copy bana kar uska naam `.env` rakho.
6. `.env` me `MONGODB_URI` me apni connection string paste karo. `<username>` aur `<password>` replace karo.
7. `JWT_SECRET` ko ek long random secret se replace karo.

## Step 3: Backend run
VS Code terminal:
```bash
cd server
npm install
npm run dev
```
Browser me `http://localhost:5000/api/health` open karo. `{ "status": "ok" }` aana chahiye.

## Step 4: Frontend run
Naya terminal:
```bash
cd client
copy .env.example .env
npm install
npm run dev
```
`http://localhost:5173` open karo. Register karke use start karo.

## Step 5: Pehli baar kya implement/configure karna hai?
- MongoDB connection string
- JWT_SECRET
- Local API URL (default already set)
- Apna account register karna
- Settings me monthly budget aur savings target set karna

## Step 6: Live deploy
1. GitHub par repository banao aur project push karo. `.env` upload mat karna.
2. Render par Web Service banao; Root Directory `server`, Build `npm install`, Start `npm start`.
3. Render environment variables: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV=production`.
4. Vercel par project import karo; Root Directory `client`.
5. Vercel env var `VITE_API_URL=https://YOUR-RENDER-URL.onrender.com/api`.
6. Deploy ke baad Vercel URL ko Render ke `CLIENT_URL` me set karo, phir Render redeploy karo.

## Notes
- MongoDB Atlas ka password kisi ko mat bhejna aur GitHub par `.env` kabhi upload mat karna.
- `CLIENT_URL` me exact Vercel URL hona chahiye, `https://` ke saath.
- Agar local CORS error aaye to `server/.env` me `CLIENT_URL=http://localhost:5173` rakho aur server restart karo.
