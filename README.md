# 🌿 ECO FILL - Zero Waste Refill Station Platform

A modern, full-stack web application for managing zero-waste refill stations with role-based user dashboards, inventory management, and payment processing.

## Features

### 👤 Customer Features
- � Email + Password Authentication (bcryptjs hashing)
- 🏪 Browse refill stations and products
- 🛒 Create refill requests with real-time price calculation
- 💳 UPI payment integration (manual approval)
- 📊 Eco dashboard with refill stats, plastic saved, money saved
- 💚 Transaction history with status tracking
- ⭐ Subscription management (basic)

### 🏪 Operator Features
- 📊 Station dashboard with today's sales & inventory
- 📋 Pending refill approval queue
- ✅ Approve/reject requests with verification
- 📦 Manage products (add/edit/delete)
- 📈 Inventory tracking (litres available)
- 📝 Transaction logs and analytics
- 🔍 Manual payment verification (UTR, screenshots)

### 🛡️ Admin Features
- 🏷️ Brand management (add/approve brands)
- 🏪 Station approval workflow
- 📊 Global analytics (total refills, revenue, users, plastic saved)
- 📈 Platform-wide insights
- 👥 User management

## Tech Stack

### Backend
- **Node.js** + **Express.js** - REST API server
- **MongoDB** + **Mongoose** OR **Firebase Firestore** - Database
  - *Choose MongoDB for traditional setup (local/cloud)*
  - *Choose Firebase for real-time sync + built-in auth*
- **JWT** - Token-based authentication
- **CORS** - Cross-origin support

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Premium glassmorphism design
- **Vanilla JavaScript** - DOM manipulation & Fetch API
- **LocalStorage** - Client-side state management
- **Dark Mode** - Theme toggle with persistence

## Project Structure

```
ecofill/
├── server.js                 # Express server entry point
├── package.json             # Dependencies
├── .env.example             # Environment template
├── .gitignore               # Git ignore rules
│
├── models/                  # MongoDB schemas
│   ├── User.js
│   ├── Station.js
│   ├── Brand.js
│   ├── Product.js
│   └── RefillTransaction.js
│
├── controllers/             # Business logic
│   ├── authController.js
│   ├── productController.js
│   ├── refillController.js
│   ├── operatorController.js
│   └── adminController.js
│
├── routes/                  # API endpoints
│   ├── auth.js
│   ├── products.js
│   ├── refill.js
│   ├── operator.js
│   └── admin.js
│
├── middleware/              # Custom middleware
│   └── auth.js             # JWT authentication & role checking
│
├── config/                  # Configuration files
│   ├── firebase.js         # Firebase initialization (optional)
│   └── firebaseAdapter.js  # Firestore adapter for dual-DB support
│
└── public/                  # Frontend (served by Express)
    ├── index.html          # Login/signup page
    ├── dashboard.html      # Main dashboard (role-based)
    ├── styles.css          # Premium eco-tech styling
    └── script.js           # Frontend logic & API integration
```

## Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local or cloud - MongoDB Atlas) - OR -
- **Firebase Project** (with Firestore enabled)

### 1. Install Dependencies
```bash
cd c:\Users\rudra\OneDrive\Desktop\Ec0fill
npm install
```

### 2. Configure Environment
```bash
# Copy the example env file
copy .env.example .env

# Edit .env with your values:
MONGODB_URI=mongodb://localhost:27017/ecofill
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Firebase (Optional - leave empty if using MongoDB only)
USE_FIREBASE=false
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
```

**Note**: For Firebase setup, see [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

### 3. Setup Your Database

**Choose ONE database option:**

#### Option A: MongoDB (Recommended for beginners)
**Local MongoDB:**
```bash
# Start MongoDB service (Windows)
"C:\Program Files\MongoDB\Server\5.0\bin\mongod.exe"
# Or if in PATH:
mongod
```

**MongoDB Atlas (Cloud):**
```
1. Create free account at mongodb.com/atlas
2. Create a cluster
3. Get connection string: mongodb+srv://user:password@cluster.mongodb.net/ecofill
4. Update MONGODB_URI in .env
5. Keep USE_FIREBASE=false in .env
```

#### Option B: Firebase Firestore (Recommended for real-time features)
```
1. See FIREBASE_SETUP.md for detailed 10-step guide
2. Create Firebase project at firebase.google.com
3. Enable Firestore database and Email/Password auth
4. Download service account key
5. Extract credentials and update .env:
   - FIREBASE_PROJECT_ID
   - FIREBASE_PRIVATE_KEY
   - FIREBASE_CLIENT_EMAIL
   - Set USE_FIREBASE=true
```

#### Option C: Hybrid (Both MongoDB + Firebase)
- Configure both MONGODB_URI and FIREBASE_* variables
- Both databases will work simultaneously
- See FIREBASE_OPERATIONS.md for migration guide

### 4. Seed Demo Data (Optional)
```bash
# Run to create demo stations and products
node seed.js
```

### 5. Start the Application
```bash
# Development mode (with auto-reload)
npm run dev

# OR Production mode
npm start
```

### 6. Access the Application
- **Login Page**: http://localhost:5000/
- **Dashboard**: http://localhost:5000/dashboard

## API Documentation

### Authentication
- `POST /api/auth/signup` - Create new account with email & password
- `POST /api/auth/login` - Login with email & password
- `GET /api/auth/me` - Get current user (requires token)

### Products
- `GET /api/products/stations` - List all approved stations
- `GET /api/products/:stationId/products` - Get products by station
- `GET /api/products/product/:productId` - Get product details
- `GET /api/products/search?query=name&category=type` - Search products

### Refill (Customer)
- `POST /api/refill/request` - Create refill request
- `GET /api/refill/history` - Get user's transaction history
- `PATCH /api/refill/:transactionId/payment` - Submit payment
- `GET /api/refill/stats` - Get user eco stats

### Operator
- `GET /api/operator/dashboard` - Operator dashboard stats
- `GET /api/operator/requests` - Get pending approval requests
- `POST /api/operator/requests/:requestId/approve` - Approve refill
- `POST /api/operator/requests/:requestId/reject` - Reject refill
- `GET /api/operator/logs` - Transaction logs
- `POST /api/operator/products` - Create/update products

### Admin
- `POST /api/admin/brands` - Create brand
- `GET /api/admin/brands` - Get brands
- `POST /api/admin/stations/:stationId/approve` - Approve station
- `GET /api/admin/analytics` - Platform analytics
- `GET /api/admin/pending-stations` - Stations awaiting approval

## Key Features Explained

### Database Flexibility
**Choose your storage backend based on your needs:**

| Feature | MongoDB | Firebase |
|---------|---------|----------|
| Local deployment | ✅ | ✗ |
| Real-time sync | ✗ | ✅ |
| Built-in auth | ✗ | ✅ |
| Cost | Free (self-hosted) | Free tier (5GB) |
| Setup complexity | Medium | Low |
| Scalability | Horizontal | Auto |
| **Use If:** | Self-hosted, cost-sensitive | Real-time features, serverless |

**See detailed comparison:**
- [FIREBASE_GUIDE.md](./FIREBASE_GUIDE.md) - Overview of Firebase integration
- [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) - Step-by-step Firebase setup (10 steps)
- [FIREBASE_OPERATIONS.md](./FIREBASE_OPERATIONS.md) - Code examples & migration guide

### Glassmorphism Design
The UI uses frosted glass effect cards with backdrop blur for a premium, modern look.

```css
background: rgba(255, 255, 255, 0.7);
backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.3);
```

### Dark Mode
Toggle dark theme that persists in localStorage:
- Automatic color variable switching
- Smooth transitions
- Accessible contrast ratios

### Role-Based Rendering
JavaScript dynamically shows/hides sections based on user role:
```javascript
showDashboard(role); // Shows customer/operator/admin view
```

### Real-Time Price Calculation
```javascript
totalPrice = pricePerMl * quantityInML
```

### Inventory Management
- Stock decreases ONLY when request is APPROVED
- Prevents overselling
- Real-time availability checks

### Payment Flow
1. User creates refill request
2. System shows UPI QR code
3. User enters UTR (Transaction ID)
4. Operator manually verifies UTR
5. On approval: inventory decreases, stats update

## Testing

### Demo Credentials
**Test User Creation:**
```
Email: test@example.com
Name: Test User
Phone: 9876543210
Password: password123
Role: Customer / Operator
```

### Test Flow
1. Go to http://localhost:5000
2. Click "Create Account"
3. Fill in the form with demo credentials above
4. Click "Create Account"
5. You'll be logged in to dashboard
6. Browse refill stations
7. Create a refill request
7. Submit payment details

## Project Notes

### Why Vanilla JS?
- ✅ No build step required
- ✅ Fast initial load
- ✅ Full control over DOM
- ✅ Easier debugging
- ✅ Perfect for dashboards

### Why Glassmorphism?
- 🎨 Premium aesthetic (similar to Apple, Microsoft, Figma)
- 💎 Great for eco/sustainability brand
- ✨ Modern and engaging
- 🌈 Supports light & dark themes

### Production Checklist
- [ ] Setup real MongoDB instance
- [ ] Add email verification for password recovery (optional)
- [ ] Implement password reset functionality
- [ ] Add input validation & sanitization (joi/yup)
- [ ] Implement rate limiting (express-rate-limit)
- [ ] Setup HTTPS/SSL
- [ ] Add file upload service (AWS S3, Cloudinary)
- [ ] Implement payment gateway (Razorpay, PhonePe)
- [ ] Add logging (Winston, Morgan)
- [ ] Setup error tracking (Sentry)
- [ ] Add API docs (Swagger/OpenAPI)
- [ ] Two-factor authentication (optional)

## Troubleshooting

### "Cannot connect to MongoDB"
```
✓ Ensure MongoDB is running
✓ Check MONGODB_URI in .env
✓ Verify network access (if using Atlas)
```

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS errors
- Check `FRONTEND_URL` in .env
- Ensure API calls use correct domain

### Firebase Initialization Issues
- Ensure `firebase-admin` is installed: `npm install firebase-admin`
- Check that Firebase service account credentials are valid
- Verify `FIREBASE_PROJECT_ID`, `FIREBASE_PRIVATE_KEY`, `FIREBASE_CLIENT_EMAIL` in .env
- See FIREBASE_SETUP.md for complete setup guide

### Switching Between Databases
- **MongoDB Only**: Set `USE_FIREBASE=false`, configure `MONGODB_URI`
- **Firebase Only**: Set `USE_FIREBASE=true`, configure Firebase variables
- **Both**: Configure all variables, both databases sync simultaneously
- Restart server after changing `USE_FIREBASE` flag

## Future Enhancements

1. **Real Payments**
   - Razorpay/PhonePe integration
   - Automated payment verification

2. **Mobile App**
   - React Native version
   - Location-based station finder
   - Push notifications

3. **Advanced Features**
   - Subscription tiers (Free, Premium, Pro)
   - Referral rewards program
   - Leaderboard for eco-warriors
   - Carbon offset certificates
   - Integration with environmental organizations

4. **Operations**
   - Inventory forecasting
   - Automated restocking alerts
   - Staff management
   - Route optimization for deliveries

5. **Analytics**
   - Real-time dashboards
   - Predictive analytics
   - Environmental impact reports

## License
MIT License - Open source

## Support
For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Check browser console & server logs
4. Verify .env configuration

---

Built with ❤️ for a sustainable future 🌍
