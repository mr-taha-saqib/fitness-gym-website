# 🚀 Quick Start Guide

## Prerequisites

You need to install these first:

1. **Node.js** - https://nodejs.org/ (Download and install the LTS version)
2. **MongoDB** - https://www.mongodb.com/try/download/community (Download and install Community Edition)

## Step-by-Step Instructions

### 1️⃣ Install MongoDB (First Time Only)

**Windows:**
- Download MongoDB Community Server from the link above
- Run the installer
- Choose "Complete" installation
- Install as a Windows Service ✓
- MongoDB will start automatically

**Verify MongoDB is running:**
- Open Command Prompt
- Type: `mongosh`
- If it connects, MongoDB is ready!

### 2️⃣ Start the Backend Server

**Option A: Use the batch file (Easy)**
- Double-click `start-backend.bat`
- Wait for "MongoDB Connected Successfully"
- Keep this window open

**Option B: Manual start**
```bash
cd backend
npm install
npm start
```

### 3️⃣ Open the Website

- Double-click `index.html` to open in your browser
- Or right-click and choose "Open with" → Your browser

### 4️⃣ Test It!

✅ Try the Contact Form (Contact page)
✅ Calculate your BMI (Pages → BMI Calculator)
✅ Click "Enroll now" to register for membership

## 🎯 That's It!

Your GymLife website is now fully functional with:
- ✅ Working contact form
- ✅ BMI calculator with results
- ✅ Membership registration
- ✅ User login system
- ✅ All data saved to MongoDB database

## 🐛 Troubleshooting

**"MongoDB connection error"**
→ Make sure MongoDB is installed and running
→ Check Windows Services for "MongoDB Server"

**"Port 3000 already in use"**
→ Close other programs using port 3000
→ Or change the port in `backend/.env`

**Forms not working**
→ Make sure the backend server is running
→ Check that `start-backend.bat` window shows "Server is running"

## 📊 View Your Data

**Using MongoDB Compass (Recommended):**
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Open database: `gymlife`
4. View collections: contacts, bmis, registrations

**Using Command Line:**
```bash
mongosh
use gymlife
db.contacts.find().pretty()
```

## 🔗 API Endpoints

Backend API is running at: `http://localhost:3000/api`

Test in browser:
- http://localhost:3000/api (Should show "GymLife API is running!")

## 📝 What's Been Added?

### Backend (New!)
- ✨ Node.js + Express server
- ✨ MongoDB database integration
- ✨ REST API for all forms
- ✨ Password encryption
- ✨ Data validation

### Frontend Updates
- ✨ Contact form → Saves to database
- ✨ BMI calculator → Shows results + saves data
- ✨ Registration modal → Creates user accounts
- ✨ Login modal → User authentication
- ✨ Success/error notifications

### Files Added
```
backend/                  # Backend server
  ├── models/            # Database schemas
  ├── routes/            # API endpoints
  ├── server.js          # Main server file
  └── package.json       # Dependencies

js/
  ├── api.js            # API functions
  └── forms.js          # Registration/Login modals
```

## 🎓 Learn More

- Full setup guide: Read `SETUP_GUIDE.md`
- Backend documentation: Read `backend/README.md`
- API documentation: See `SETUP_GUIDE.md` → API Endpoints section

---

**Need help? Check the troubleshooting section above or read the full setup guide!**
