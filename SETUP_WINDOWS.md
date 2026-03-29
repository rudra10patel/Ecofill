# 🌿 Eco Fill - Windows Setup Guide

## Step-by-Step Installation (Windows 10/11)

### 1️⃣ Install Prerequisites

#### Install Node.js
1. Go to https://nodejs.org/
2. Download LTS version (recommended)
3. Run installer with default settings
4. Verify installation:
   ```powershell
   node --version
   npm --version
   ```

#### Install MongoDB (Option A: Local)
1. Go to https://www.mongodb.com/try/download/community
2. Download Community Server
3. Run installer, choose "Install MongoDB as a Service"
4. Select "Run the server as a Windows Service"
5. Verify it's running in Services (Services.msc)

**OR Install MongoDB (Option B: Cloud - Recommended)**
1. Go to https://www.mongodb.com/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Copy to `.env` file

### 2️⃣ Setup Application

#### Open PowerShell in Project Folder
```powershell
# Navigate to the project
cd "c:\Users\rudra\OneDrive\Desktop\Ec0fill"

# Verify you're in right folder
ls
```

#### Install Dependencies
```powershell
npm install
```

This will install:
- express (API framework)
- mongoose (MongoDB driver)
- cors (cross-origin)
- dotenv (environment variables)

### 3️⃣ Configure Environment

#### Edit .env File
```powershell
# Open in Notepad
notepad .env
```

**For Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/ecofill
JWT_SECRET=ecofill_secret_key_2026
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecofill
JWT_SECRET=ecofill_secret_key_2026
PORT=5000
NODE_ENV=development
```

### 4️⃣ Start MongoDB (if using local)

#### Option A: Windows Service (if installed)
MongoDB should auto-start. Check in Services.msc

#### Option B: Manual Start
```powershell
# If MongoDB is installed
mongod

# If added to PATH
"C:\Program Files\MongoDB\Server\VERSION\bin\mongod.exe"
```

Leave this window open.

### 5️⃣ Start the Application

#### In New PowerShell Window
```powershell
cd "c:\Users\rudra\OneDrive\Desktop\Ec0fill"

# Development mode (recommended)
npm run dev

# OR Production mode
npm start
```

You should see:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
```

### 6️⃣ Open in Browser

1. Open Chrome/Edge/Firefox
2. Go to: **http://localhost:5000**
3. You should see the Eco Fill login page

---

## 🎯 Quick Testing

### Step 1: Sign Up
1. Click "Create Account" button
2. Fill in:
   - Name: "Test User"
   - Email: "test@example.com"
   - Phone: "9876543210"
   - Password: "password123"
   - Confirm Password: "password123"
   - Role: "Customer"
3. Click "Create Account"

### Step 2: You're Logged In!
1. You should be automatically logged in to the dashboard
2. No OTP needed - direct access!

### Step 3: Browse Features
- View the eco stats (plastic saved, refills)
- Select a station
- Create a refill request
- Submit payment details

### Step 4: Test Login
1. Click "Logout" button (bottom of sidebar)
2. Go back to http://localhost:5000
3. Use the same email and password to log back in

---

## 🔧 Troubleshooting on Windows

### Problem: "npm is not recognized"

**Solution:** Node.js not in PATH
```powershell
# Verify Node installation
node --version

# If not working, add to PATH:
# 1. Right-click "This PC"
# 2. Click "Properties"
# 3. Click "Advanced system settings"
# 4. Click "Environment Variables"
# 5. Add Node.js installation path to PATH
```

### Problem: "Cannot connect to MongoDB"

**Solution:**
```powershell
# Check if service is running (Windows Service)
Get-Service MongoDB

# If not running, start it:
Start-Service MongoDB

# Or if running manually, start mongod.exe in another window
```

### Problem: "Port 5000 already in use"

**Solution 1:** Kill process using port
```powershell
# Find process
netstat -ano | findstr :5000

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F
```

**Solution 2:** Change PORT in .env
```
PORT=3000
```

### Problem: "Cannot find module"

**Solution:**
```powershell
# Delete node_modules and reinstall
rmdir node_modules -r
npm install
```

### Problem: ".env file not found"

**Solution:**
```powershell
# Create from example
copy .env.example .env

# Edit the file
notepad .env
```

---

## 📱 Test Accounts Reference

### For Demo/Testing

After creating an account, you can test different roles:

**Customer Testing:**
- Create account with "Customer" role
- Browse stations
- Create refill requests
- Enter dummy UTR: 123456789012

**Operator Testing:**
- Create new account with "Operator" role
- Access operator dashboard
- Approve/reject requests

**Admin Testing:**
- Manually update `.env` or create via database
- Access admin analytics

---

## 🚀 Running Commands

All commands run in PowerShell from project directory:

```powershell
# Development (with auto-reload on file changes)
npm run dev

# Production
npm start

# Install new package
npm install package-name

# Seed demo data (after app is running)
node seed.js
```

---

## 📂 Important Files

| File | Purpose |
|------|---------|
| `server.js` | Main server file - start here if issues |
| `.env` | Configuration (edit with your settings) |
| `public/index.html` | Login page |
| `public/dashboard.html` | Main app page |
| `public/script.js` | Frontend logic |
| `public/styles.css` | Styling |

---

## 💡 Tips

✅ **Keep three windows open:**
1. PowerShell for `mongod` (if local MongoDB)
2. PowerShell for `npm run dev`
3. Browser window

✅ **Use Dark Mode Toggle** - Button in bottom-left of sidebar

✅ **Responsive Design** - Works on mobile, tablet, desktop

✅ **Check Browser Console** - F12 -> Console for any errors

✅ **Check Terminal Logs** - Where `npm run dev` shows output

---

## 🆘 Still Having Issues?

1. **Check all three windows are running:**
   - MongoDB (if local)
   - npm server
   - Browser

2. **Verify .env is correct:**
   ```powershell
   cat .env
   ```

3. **Check browser console:**
   - F12 -> Console tab
   - Look for red errors

4. **Check server logs:**
   - Look at PowerShell running `npm run dev`
   - Look for error messages

5. **Restart everything:**
   - Close all windows
   - Start from step "Start MongoDB"

---

## ✨ Next Steps After Setup

1. **Explore the UI** - Try different roles
2. **Read API docs** - In README.md
3. **Customize colors** - In public/styles.css
4. **Add real payments** - Replace UPI placeholder
5. **Deploy** - Host on Heroku, Railway, or Vercel

---

Happy coding! 🌿
