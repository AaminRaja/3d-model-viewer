# 3D Model Viewer

A MERN-based web application to upload, store, and view 3D models in GLB format.

## Tech Stack
- Frontend: React (Vite), react-three-fiber, @react-three/drei
- Backend: Node.js, Express
- Database: MongoDB (Atlas) — stores model metadata
- File storage: Cloudinary — stores the actual .glb binary files
- Auth: JWT (single admin account)

## Project Structure
- `server/` — Express API
- `client/` — React frontend

## Setup

### Backend
```
cd server
npm install
cp .env.example .env   # fill in MongoDB, Cloudinary, JWT, admin credentials
node generateAdminHash.js yourPassword   # copy output into .env as ADMIN_PASSWORD_HASH
node index.js
```

### Frontend
```
cd client
npm install
cp .env.example .env   # set VITE_API_URL to your backend URL
npm run dev
```

## Live Links
- Hosted app: TBD
- Video walkthrough: TBD
