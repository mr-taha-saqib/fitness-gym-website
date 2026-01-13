@echo off
echo ========================================
echo  Starting GymLife Backend Server
echo ========================================
echo.

cd backend

echo Checking if dependencies are installed...
if not exist "node_modules\" (
    echo Dependencies not found. Installing...
    npm install
    echo.
)

echo Starting the server...
echo.
echo Backend will be available at: http://localhost:3000
echo API endpoint: http://localhost:3000/api
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

npm start
