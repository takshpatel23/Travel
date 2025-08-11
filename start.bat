@echo off
set PORT=5001
echo Starting GlobeTrotter Travel Planning Application on PORT %PORT%...
echo.
echo Make sure MongoDB is running on localhost:27017
echo.
echo Starting both frontend and backend...
npm run dev
pause
