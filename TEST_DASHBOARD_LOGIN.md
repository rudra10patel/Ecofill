# Dashboard Login Test Guide

## Server Status
✅ Server running on http://localhost:5000
✅ Local JSON Database (localDb.js) active
✅ All controllers using local database

## Test Users (Pre-registered in localStorage)

### Customer Account
- **Email**: customer@test.com
- **Password**: password123
- **Role**: customer
- **Dashboard Features**: 
  - View refill statistics (total refills, plastic saved, money saved)
  - Browse stations and products
  - Create refill requests
  - Payment submission
  - Transaction history

### Operator Account
- **Email**: operator@test.com
- **Password**: password123
- **Role**: operator
- **Dashboard Features**:
  - View today's sales and pending approvals
  - See inventory value
  - View pending refill requests
  - Approve/reject customer requests
  - View transaction logs

### Admin Account
- **Email**: admin@test.com
- **Password**: password123
- **Role**: admin
- **Dashboard Features**:
  - View global analytics (total refills, revenue, users, stations, plastic saved)
  - Manage brands (add/view)
  - Approve pending stations
  - System-wide statistics

## How to Test

### Step 1: Login
1. Go to http://localhost:5000/
2. On the login form, enter one of the test credentials above
3. Click "Login"
4. You should see: ✅ Login successful notification

### Step 2: Verify Dashboard Loads
After login, you should:
1. Be redirected to /dashboard.html
2. See the dashboard page with:
   - Sidebar with navigation items
   - User info (name, role, avatar) in top-right
   - Dashboard content for your role
   - Dark mode toggle and logout buttons

### Step 3: Verify Role-Based Content
- **Customer**: Should see "New Refill" form, recent transaction history
- **Operator**: Should see pending requests with approve/reject buttons
- **Admin**: Should see analytics cards and brand/station management sections

### Step 4: Test Features

#### Customer:
- Fill in the refill form (select station, product, quantity)
- Verify price calculates correctly
- Submit and see payment modal appear

#### Operator:
- Should see pending refill requests
- Click "Approve" or "Reject" buttons
- Should show success notification

#### Admin:
- Should see total global statistics
- "Approve Station" buttons should work
- Brand list should display

## If Dashboard Doesn't Load

### Check Browser Console
1. Press F12 to open Developer Tools
2. Go to "Console" tab
3. Look for any red error messages
4. Check "Network" tab to see if dashboard.html loads

### Check localStorage
1. In Developer Tools, go to "Application" → "Storage" → "localStorage"
2. You should see:
   - `token`: Contains base64 encoded user token
   - `user`: Contains user object (name, email, role, etc.)

### Verify Script Loaded
1. In Console, type: `console.log(appState)`
2. Should show the current app state with user and token

## Common Issues & Solutions

### Issue: "Invalid email or password"
- **Solution**: Check spelling of email/password exactly as shown above
- Ensure caps lock is off

### Issue: Login works but blank dashboard page
- **Solution**: Check browser console (F12) for JavaScript errors
- Refresh the page (Ctrl+R)
- Clear browser cache and localStorage

### Issue: Data not showing
- **Solution**: JavaScript data loading functions are working
- Demo data is populated in script.js for each role
- If blank, check console for fetch errors

### Issue: Page redirects back to login
- **Solution**: Verify localStorage has `token` and `user`
- Session may have expired - login again

## Architecture

### Frontend Flow
```
index.html (Login Page)
    ↓ (successful login)
    ↓ (stores token + user in localStorage)
dashboard.html (Redirects here)
    ↓ (checkAndLoadDashboard() called)
    ↓ (verifies token exists)
    ↓ (setupDashboard() shows role-based content)
    ↓ (loadDashboardData() populate with demo data)
Displays Customer/Operator/Admin Dashboard
```

### Local Database
- Storage: `db.json` file in project root
- Format: JSON with collections (users, stations, brands, products, transactions)
- Initializes on server startup with 3 test users + demo data
- All CRUD operations stored in-memory and persisted to file

### Authentication
- Method: localStorage + base64 token encoding
- Test Mode: Passwords stored in plain text for demo purposes
- No backend password hashing in local mode (USE_FIREBASE=false)

## Files Modified

✅ `public/script.js` - Complete rewrite with proper initialization
✅ `public/dashboard.html` - All required element IDs present
✅ `localDb.js` - JSON database abstraction layer
✅ `localAuthController.js` - Local authentication handler
✅ `server.js` - Updated to use local database
✅ `.env` - USE_FIREBASE=false

## Next Steps

1. ✅ Test login with all 3 user accounts
2. ✅ Verify dashboard displays correctly
3. ✅ Test role-based content visibility
4. ✅ Try API endpoints (approve request, add brand, etc.)
5. 📝 After verification, can enhance with real API integration
