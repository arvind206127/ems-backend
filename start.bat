@echo off
echo Starting EMS Backend on port 5001...

set PORT=5001
set NODE_ENV=development
set MONGODB_URI=mongodb+srv://arvindkumar_123:Arvind206127@cluster0.mkrht8z.mongodb.net/ems_db?retryWrites=true^&w=majority^&appName=Cluster0
set JWT_SECRET=ems_super_secret_jwt_key_2026
set JWT_EXPIRE=7d
set FRONTEND_URL=http://localhost:5173

cd /d %~dp0
npx nodemon server.js
