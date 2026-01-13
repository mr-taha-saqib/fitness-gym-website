# GymLife - Complete Setup Guide

This guide will walk you through setting up the complete GymLife fitness website with backend integration.

## 📋 Overview

The GymLife project now includes:
- **Frontend**: HTML, CSS, JavaScript website
- **Backend**: Node.js + Express API server
- **Database**: MongoDB for data storage

## 🔧 Prerequisites Installation

### 1. Install Node.js

**Download and install Node.js from:** https://nodejs.org/

Choose the LTS (Long Term Support) version.

**Verify installation:**
```bash
node --version
npm --version
```

### 2. Install MongoDB

#### Windows Installation:

1. **Download MongoDB Community Edition:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select "Windows" platform
   - Download the MSI installer

2. **Run the installer:**
   - Run the downloaded .msi file
   - Choose "Complete" installation
   - Install MongoDB as a Service (recommended)
   - Install MongoDB Compass (GUI tool - optional but recommended)

3. **Verify MongoDB is running:**
   ```bash
   mongosh
   ```
   Or check Windows Services for "MongoDB Server"

#### Mac Installation:

```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify
mongosh
```

#### Linux Installation (Ubuntu/Debian):

```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify
mongosh
```

## 🚀 Backend Setup

### Step 1: Navigate to Backend Directory

Open a terminal/command prompt and navigate to the backend folder:

```bash
cd "c:\Users\DELL\Downloads\gymlife-master\gymlife-master\backend"
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages (Express, MongoDB driver, etc.)

### Step 3: Configure Environment (Optional)

The `.env` file is already configured with default values:

```
MONGODB_URI=mongodb://localhost:27017/gymlife
PORT=3000
```

**If you're using MongoDB Atlas (cloud):**
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string
4. Update `.env` with: `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gymlife`

### Step 4: Start the Backend Server

```bash
npm start
```

**For development with auto-restart:**
```bash
npm run dev
```

**You should see:**
```
Server is running on http://localhost:3000
API is available at http://localhost:3000/api
MongoDB Connected Successfully
```

✅ **Backend is now running!**

## 🌐 Frontend Setup

### Step 1: Open the Website

Navigate back to the main directory and open `index.html` in your browser:

**Option A - Double-click:**
- Find `index.html` in File Explorer
- Double-click to open in your default browser

**Option B - Command line:**
```bash
cd "c:\Users\DELL\Downloads\gymlife-master\gymlife-master"
start index.html
```

**Option C - Live Server (Recommended for development):**
If you have VS Code with Live Server extension:
- Right-click `index.html`
- Select "Open with Live Server"

### Step 2: Test the Features

The website should now be fully functional!

## ✨ Features to Test

### 1. Contact Form
- Navigate to "Contact" page
- Fill in: Name, Email, Website (optional), Message
- Click "Submit"
- You should see a success message
- Data is saved to MongoDB

### 2. BMI Calculator
- Navigate to "BMI Calculator" (Pages > Bmi calculate)
- Fill in: Height (cm), Weight (kg), Age, Sex
- Click "Calculate"
- See your BMI result with category and recommendations
- Data is saved to MongoDB

### 3. Membership Registration
- On any page, click "Enroll now" or "Appointment" button
- Fill in the registration form:
  - Full Name
  - Email
  - Phone Number
  - Select Membership Plan
  - Password (min 6 characters)
  - Confirm Password
- Click "Enroll Now"
- Registration is saved to MongoDB

### 4. Login
- Click any "Login" or "My account" link
- Enter your registered email and password
- Click "Login"
- You'll be logged in and your name will appear in the navigation

## 🔍 Verify Everything is Working

### Check Backend API:

Open your browser and visit:
- http://localhost:3000/api - Should show: `{"message":"GymLife API is running!"}`

### Check MongoDB Data:

**Using MongoDB Compass (GUI):**
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Look for `gymlife` database
4. Check collections: `contacts`, `bmis`, `registrations`

**Using Command Line:**
```bash
mongosh
use gymlife
db.contacts.find()
db.bmis.find()
db.registrations.find()
```

## 📊 API Endpoints Reference

### Contact Form
- `POST http://localhost:3000/api/contact` - Submit contact form
- `GET http://localhost:3000/api/contact` - Get all contacts

### BMI Calculator
- `POST http://localhost:3000/api/bmi/calculate` - Calculate BMI
- `GET http://localhost:3000/api/bmi` - Get all BMI records
- `GET http://localhost:3000/api/bmi/stats` - Get statistics

### Registration
- `POST http://localhost:3000/api/registration` - Register new member
- `POST http://localhost:3000/api/registration/login` - Login
- `GET http://localhost:3000/api/registration` - Get all registrations
- `GET http://localhost:3000/api/registration/admin/stats` - Get stats

## 🐛 Troubleshooting

### Backend won't start

**Error: "MongoDB Connection Error"**
- Make sure MongoDB is running:
  - Windows: Check Services for "MongoDB Server"
  - Mac: `brew services list`
  - Linux: `sudo systemctl status mongod`
- Try restarting MongoDB

**Error: "Port 3000 already in use"**
- Change PORT in `backend/.env` to another port (e.g., 3001)
- Update `js/api.js` line 2: `const API_BASE_URL = 'http://localhost:3001/api';`

**Error: "Cannot find module"**
- Run `npm install` again in the backend directory

### Forms not submitting

**Error: "Network error" in browser**
- Make sure backend server is running (check terminal)
- Check if http://localhost:3000/api is accessible
- Check browser console (F12) for error messages

**CORS errors**
- Backend is configured to allow all origins
- Make sure you're accessing the website via a proper URL (not file://)
- Use Live Server or open via http://localhost

### MongoDB issues

**Can't connect to MongoDB**
- Check if MongoDB service is running
- Try: `mongosh` to test connection
- Check firewall settings

**Database/Collections not created**
- MongoDB creates them automatically on first data insert
- Try submitting a form first, then check

## 📁 Project Structure

```
gymlife-master/
│
├── backend/                 # Backend API server
│   ├── models/             # Database models
│   │   ├── Contact.js
│   │   ├── BMI.js
│   │   └── Registration.js
│   ├── routes/             # API routes
│   │   ├── contact.js
│   │   ├── bmi.js
│   │   └── registration.js
│   ├── .env                # Environment variables
│   ├── server.js           # Main server file
│   ├── package.json        # Dependencies
│   └── README.md           # Backend documentation
│
├── js/                     # Frontend JavaScript
│   ├── api.js             # API communication functions
│   ├── forms.js           # Registration/Login modals
│   └── main.js            # Original template JS
│
├── css/                    # Stylesheets
├── img/                    # Images
├── index.html             # Home page
├── contact.html           # Contact page (with backend)
├── bmi-calculator.html    # BMI calculator (with backend)
└── [other HTML pages]     # Other pages

```

## 🚀 Next Steps

1. **Customize the design** - Edit CSS files to match your brand
2. **Add more features** - Extend the API with new endpoints
3. **Implement authentication** - Add JWT tokens for secure sessions
4. **Email notifications** - Send emails when forms are submitted
5. **Admin dashboard** - Create a page to view all submissions
6. **Payment integration** - Add payment gateway for memberships

## 💡 Tips

- Keep the backend server running while using the website
- Use `npm run dev` during development for auto-restart
- Check MongoDB Compass to see your data in real-time
- Use browser DevTools (F12) to debug frontend issues
- Check terminal logs for backend errors

## 🆘 Still Having Issues?

Common issues and solutions:

1. **"npm: command not found"** - Install Node.js first
2. **"mongod: command not found"** - Install MongoDB first
3. **Forms show errors** - Check if backend is running
4. **Data not saving** - Check MongoDB connection
5. **Page not loading properly** - Clear browser cache

## 📞 Support

For more detailed backend documentation, see: `backend/README.md`

---

**Congratulations! Your GymLife website is now fully functional with backend integration!** 🎉
