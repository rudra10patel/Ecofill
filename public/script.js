// ============================================
// ECO FILL - FRONTEND JAVASCRIPT APPLICATION
// ============================================

const API_BASE = 'http://localhost:5000/api';

console.log('✅ Script.js loading...');

// ============================================
// TEST USERS (LOCAL STORAGE MODE)
// ============================================
const TEST_USERS = [
  {
    id: 'user_1',
    name: 'John Customer',
    email: 'customer@test.com',
    phone: '9999999999',
    password: 'password123',
    role: 'customer',
    totalRefills: 12,
    totalSpent: 3500,
    plasticSaved: 45
  },
  {
    id: 'user_2',
    name: 'Alice Operator',
    email: 'operator@test.com',
    phone: '8888888888',
    password: 'password123',
    role: 'operator',
    totalRefills: 156,
    totalSpent: 45000,
    plasticSaved: 850
  },
  {
    id: 'user_3',
    name: 'Admin User',
    email: 'admin@test.com',
    phone: '7777777777',
    password: 'password123',
    role: 'admin',
    totalRefills: 2456,
    totalSpent: 650000,
    plasticSaved: 12500
  }
];

// State Management
const appState = {
  user: null,
  token: null,
  currentMode: 'customer',
  currentRequestId: null,
  darkMode: localStorage.getItem('darkMode') === 'true'
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initializeTestUsers();
  initApp();
});

function initializeTestUsers() {
  // Store test users in localStorage if not already there
  if (!localStorage.getItem('allUsers')) {
    localStorage.setItem('allUsers', JSON.stringify(TEST_USERS));
  }
}

function initApp() {
  // Check if on login page or dashboard
  const isLoginPage = window.location.pathname.includes('index.html') || window.location.pathname === '/';
  const isDashboardPage = window.location.pathname.includes('dashboard.html') || window.location.pathname === '/dashboard';

  if (isLoginPage) {
    setupAuthPage();
  } else if (isDashboardPage) {
    checkAndLoadDashboard();
  }

  // Apply dark mode preference
  if (appState.darkMode) {
    enableDarkMode();
  }
}

function setupAuthPage() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginSubmit);
  }
  if (signupForm) {
    signupForm.addEventListener('submit', handleSignupSubmit);
  }

  // Show demo credentials
  setTimeout(() => {
    showNotification('📝 Demo: customer@test.com | operator@test.com | admin@test.com (all: password123)', 'info');
  }, 300);
}

function checkAndLoadDashboard() {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');

  if (!token || !user) {
    window.location.href = '/';
    return;
  }

  appState.token = token;
  appState.user = JSON.parse(user);

  setupDashboard();
  loadDashboardData();
}

// ============================================
// AUTH HANDLERS (LOCAL STORAGE MODE)
// ============================================

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const user = allUsers.find(u => u.email === email && u.password === password);

    if (user) {
      // Create a simple token
      const token = btoa(JSON.stringify({ id: user.id, email: user.email, timestamp: Date.now() }));
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      showNotification('Login successful! 🎉', 'success');
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 500);
    } else {
      showNotification('Invalid email or password', 'error');
    }
  } catch (error) {
    showNotification(error.message, 'error');
  }
}

function handleSignupSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const phone = document.getElementById('signupPhone').value;
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('signupConfirmPassword').value;
  const role = document.getElementById('signupRole').value;

  if (password !== confirmPassword) {
    showNotification('Passwords do not match', 'error');
    return;
  }

  if (password.length < 6) {
    showNotification('Password must be at least 6 characters', 'error');
    return;
  }

  try {
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    
    // Check if email already exists
    if (allUsers.find(u => u.email === email)) {
      showNotification('Email already registered', 'error');
      return;
    }

    // Create new user
    const newUser = {
      id: `user_${Date.now()}`,
      name,
      email,
      phone,
      password,
      role: role || 'customer',
      totalRefills: 0,
      totalSpent: 0,
      plasticSaved: 0
    };

    // Save to localStorage
    allUsers.push(newUser);
    localStorage.setItem('allUsers', JSON.stringify(allUsers));

    // Login the user
    const token = btoa(JSON.stringify({ id: newUser.id, email: newUser.email, timestamp: Date.now() }));
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(newUser));

    showNotification('Account created successfully! 🎉', 'success');
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 500);
  } catch (error) {
    showNotification(error.message, 'error');
  }
}



function switchForm(formName) {
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  const form = document.getElementById(`${formName}Form`);
  if (form) form.classList.add('active');
}

// ============================================
// DASHBOARD SETUP
// ============================================

function setupDashboard() {
  const role = appState.user.role;
  const sidebarNav = document.getElementById('sidebarNav');
  const userAvatar = document.getElementById('userAvatar');
  const userName = document.getElementById('userName');
  const userRole = document.getElementById('userRole');

  // Set user info
  userAvatar.textContent = appState.user.name.charAt(0).toUpperCase();
  userName.textContent = appState.user.name;
  userRole.textContent = role.charAt(0).toUpperCase() + role.slice(1);

  // Setup sidebar navigation
  setupSidebarNav(role);

  // Setup event listeners
  document.getElementById('darkModeToggle').addEventListener('click', toggleDarkMode);
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('sidebarToggle').addEventListener('click', toggleSidebar);

  // Show appropriate dashboard
  showDashboard(role);
}

function setupSidebarNav(role) {
  const sidebarNav = document.getElementById('sidebarNav');
  sidebarNav.innerHTML = '';

  const navItems = {
    customer: [
      { text: 'Dashboard', icon: '📊', section: 'customer' },
      { text: 'Browse Refills', icon: '🛒', section: 'browse' }
    ],
    operator: [
      { text: 'Dashboard', icon: '📊', section: 'operator' },
      { text: 'Pending Approvals', icon: '⏳', section: 'approvals' },
      { text: 'Inventory', icon: '📦', section: 'inventory' }
    ],
    admin: [
      { text: 'Analytics', icon: '📈', section: 'admin' },
      { text: 'Manage Brands', icon: '🏷️', section: 'brands' },
      { text: 'Approve Stations', icon: '✅', section: 'stations' }
    ]
  };

  (navItems[role] || navItems.customer).forEach(item => {
    const button = document.createElement('button');
    button.className = 'nav-item active';
    button.innerHTML = `${item.icon} ${item.text}`;
    button.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      button.classList.add('active');
      document.getElementById('pageTitle').textContent = item.text;
    });
    sidebarNav.appendChild(button);
  });
}

function showDashboard(role) {
  document.querySelectorAll('.dashboard-section').forEach(s => s.style.display = 'none');

  const sectionMap = {
    customer: 'customerDashboard',
    operator: 'operatorDashboard',
    admin: 'adminDashboard'
  };

  const sectionId = sectionMap[role] || sectionMap.customer;
  const section = document.getElementById(sectionId);
  if (section) section.style.display = 'block';
}

// ============================================
// DATA LOADING
// ============================================

async function loadDashboardData() {
  const role = appState.user.role;

  switch (role) {
    case 'customer':
      loadCustomerDataLocal();
      break;
    case 'operator':
      loadOperatorDataLocal();
      break;
    case 'admin':
      loadAdminDataLocal();
      break;
  }
}

function loadCustomerDataLocal() {
  try {
    // Demo stations
    const stations = [
      { _id: '1', name: 'Eco Hub Downtown', location: 'Main Street, City Center', operator_id: 'user_2', isApproved: true },
      { _id: '2', name: 'Green Valley Station', location: 'Valley Road, Suburb', operator_id: 'user_2', isApproved: true },
      { _id: '3', name: 'Eco Plus Mall', location: 'Shopping Complex, Downtown', operator_id: 'user_2', isApproved: true }
    ];
    populateStationSelect(stations);

    // Demo stats
    const stats = {
      totalRefills: appState.user.totalRefills || 0,
      totalSpent: appState.user.totalSpent || 0,
      plasticSaved: appState.user.plasticSaved || 0,
      subscription: 'free'
    };
    updateCustomerStats(stats);

    // Demo history
    const history = [
      { _id: '1', product_id: 'prod1', quantity_ml: 500, price: 250, status: 'completed', createdAt: new Date(Date.now() - 2*24*60*60*1000) },
      { _id: '2', product_id: 'prod2', quantity_ml: 250, price: 150, status: 'completed', createdAt: new Date(Date.now() - 5*24*60*60*1000) }
    ];
    displayRefillHistory(history);

    // Setup refill form
    setupRefillForm();
  } catch (error) {
    console.error('Error loading customer data:', error);
  }
}

function loadOperatorDataLocal() {
  try {
    // Demo dashboard data
    const dashboard = {
      todaysSales: 4250,
      totalRefills: appState.user.totalRefills || 0,
      inventoryValue: 18500,
      pendingApprovals: 3
    };
    updateOperatorDashboard(dashboard);

    // Demo pending requests
    const pendingRequests = [
      { 
        _id: '101', 
        user_id: { name: 'John Doe' }, 
        product_id: { name: 'Shampoo - Herbal' }, 
        quantity_ml: 500, 
        price: 250,
        status: 'pending',
        paymentProof: 'UTR123456'
      },
      { 
        _id: '102', 
        user_id: { name: 'Jane Smith' }, 
        product_id: { name: 'Detergent - Eco' }, 
        quantity_ml: 1000, 
        price: 450,
        status: 'pending',
        paymentProof: 'UTR123457'
      }
    ];
    displayPendingRequests(pendingRequests);
  } catch (error) {
    console.error('Error loading operator data:', error);
  }
}

function loadAdminDataLocal() {
  try {
    // Demo analytics
    const analytics = {
      totalUsers: 1542,
      totalRefills: 8536,
      totalRevenue: 1850000,
      plasticSavedKg: 42560,
      activeBrands: 8,
      activeStations: 24
    };
    updateAdminAnalytics(analytics);

    // Demo brands
    const brands = [
      { _id: '1', name: 'EcoWash', category: 'shampoo', isApproved: true },
      { _id: '2', name: 'GreenClean', category: 'detergent', isApproved: true },
      { _id: '3', name: 'NaturalCare', category: 'soap', isApproved: false }
    ];
    displayBrands(brands);

    // Demo pending stations
    const pendingStations = [
      { _id: 'st1', name: 'Eco North Station', location: 'North District', operator_id: { name: 'Bob Wilson' } },
      { _id: 'st2', name: 'Green South Hub', location: 'South End', operator_id: { name: 'Alice Johnson' } }
    ];
    displayPendingStations(pendingStations);
  } catch (error) {
    console.error('Error loading admin data:', error);
  }
}

// Setup operator handlers (stub)
function setupOperatorHandlers() {
  console.log('Operator handlers setup complete');
}

// ============================================
// CUSTOMER DASHBOARD
// ============================================

function populateStationSelect(stations) {
  const select = document.getElementById('stationSelect');
  if (!select) return;
  select.innerHTML = '<option value="">Choose a station...</option>';
  stations.forEach(station => {
    const option = document.createElement('option');
    option.value = station._id;
    option.textContent = `${station.name} - ${station.location}`;
    select.appendChild(option);
  });
}

async function setupRefillForm() {
  const stationSelect = document.getElementById('stationSelect');
  const productSelect = document.getElementById('productSelect');
  const quantityInput = document.getElementById('quantityInput');
  const priceDisplay = document.getElementById('priceDisplay');
  const refillForm = document.getElementById('refillForm');

  if (!refillForm) return;

  stationSelect?.addEventListener('change', async (e) => {
    const stationId = e.target.value;
    if (stationId) {
      try {
        const productsRes = await fetch(`${API_BASE}/products/${stationId}/products`);
        const products = await productsRes.json();
        
        productSelect.innerHTML = '<option value="">Choose a product...</option>';
        products.forEach(product => {
          const option = document.createElement('option');
          option.value = product._id;
          option.dataset.price = product.price_per_ml;
          option.textContent = `${product.name} (₹${product.price_per_ml}/ml)`;
          productSelect.appendChild(option);
        });
      } catch (error) {
        console.error('Error loading products:', error);
      }
    }
  });

  const calculatePrice = () => {
    const pricePerMl = parseFloat(productSelect?.options[productSelect?.selectedIndex]?.dataset.price || 0);
    const quantity = parseFloat(quantityInput?.value || 0);
    const totalPrice = pricePerMl * quantity;
    if (priceDisplay) priceDisplay.value = `₹${totalPrice.toFixed(2)}`;
  };

  productSelect?.addEventListener('change', calculatePrice);
  quantityInput?.addEventListener('input', calculatePrice);

  refillForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const productId = productSelect.value;
    const stationId = stationSelect.value;
    const quantityMl = parseFloat(quantityInput.value);

    try {
      const response = await fetch(`${API_BASE}/refill/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${appState.token}`
        },
        body: JSON.stringify({ product_id: productId, station_id: stationId, quantity_ml: quantityMl })
      });

      const data = await response.json();

      if (response.ok) {
        appState.currentRequestId = data.transaction._id;
        showPaymentModal(data.transaction.price);
        refillForm.reset();
        if (priceDisplay) priceDisplay.value = '₹0';
      } else {
        showNotification(data.error || 'Failed to create refill request', 'error');
      }
    } catch (error) {
      showNotification(error.message, 'error');
    }
  });
}

function updateCustomerStats(stats) {
  const refillsEl = document.getElementById('totalRefills');
  const plasticEl = document.getElementById('plasticSaved');
  const moneyEl = document.getElementById('moneySaved');
  
  if (refillsEl) refillsEl.textContent = stats.totalRefills || 0;
  if (plasticEl) plasticEl.textContent = `${((stats.plasticSaved || 0) / 1000).toFixed(2)} kg`;
  if (moneyEl) moneyEl.textContent = `₹${stats.totalSpent || 0}`;
}

function displayRefillHistory(transactions) {
  const list = document.getElementById('transactionsList');
  if (!list) return;
  
  if (!transactions || transactions.length === 0) {
    list.innerHTML = '<p style="text-align: center; color: #999;">No transactions yet</p>';
    return;
  }

  list.innerHTML = transactions.map(t => `
    <div class="transaction-item">
      <div class="item-header">
        <div class="item-title">${t.product_id?.name || 'Product'}</div>
        <span class="status-badge status-${t.status}">${(t.status || 'pending').toUpperCase()}</span>
      </div>
      <div class="item-meta">Quantity: ${t.quantity_ml}ml | Price: ₹${t.price}</div>
      <div class="item-meta">${new Date(t.created_at || t.createdAt).toLocaleDateString()}</div>
    </div>
  `).join('');
}

function showPaymentModal(amount) {
  const modal = document.getElementById('paymentModal');
  if (!modal) return;
  
  const amountEl = document.getElementById('paymentAmount');
  if (amountEl) amountEl.textContent = `₹${amount.toFixed(2)}`;
  modal.style.display = 'flex';

  const paymentForm = document.getElementById('paymentForm');
  if (paymentForm) {
    paymentForm.onsubmit = async (e) => {
      e.preventDefault();
      const utr = document.getElementById('utrInput').value;
      const screenshot = document.getElementById('screenshotInput').files[0];

      try {
        const formData = new FormData();
        formData.append('utr', utr);
        formData.append('paymentMethod', 'upi');
        if (screenshot) formData.append('screenshot', screenshot);

        const response = await fetch(`${API_BASE}/refill/${appState.currentRequestId}/payment`, {
          method: 'PATCH',
          headers: { 'Authorization': `Bearer ${appState.token}` },
          body: formData
        });

        if (response.ok) {
          showNotification('Payment submitted! Waiting for operator approval.', 'success');
          closeModal('paymentModal');
          paymentForm.reset();
          setTimeout(() => loadDashboardData(), 1000);
        }
      } catch (error) {
        showNotification(error.message, 'error');
      }
    };
  }
}

// ============================================
// OPERATOR DASHBOARD
// ============================================

function updateOperatorDashboard(data) {
  const todayEl = document.getElementById('operatorTodaySales');
  const pendingEl = document.getElementById('pendingApprovals');
  const inventoryEl = document.getElementById('inventoryTotal');
  const refillsEl = document.getElementById('operatorTotalRefills');
  
  if (todayEl) todayEl.textContent = `₹${data.todaysSales || 0}`;
  if (pendingEl) pendingEl.textContent = data.pendingApprovals || 0;
  if (inventoryEl) inventoryEl.textContent = `₹${(data.inventoryValue / 1000 || 0).toFixed(2)}K`;
  if (refillsEl) refillsEl.textContent = data.totalRefills || 0;
}

function displayPendingRequests(requests) {
  const list = document.getElementById('pendingRequestsList');
  if (!list) return;
  
  if (!requests || requests.length === 0) {
    list.innerHTML = '<p style="text-align: center; color: #999;">No pending requests</p>';
    return;
  }

  list.innerHTML = requests.map(r => `
    <div class="request-item">
      <div class="item-header">
        <div class="item-title">${r.user_id?.name || 'User'}</div>
      </div>
      <div class="item-meta">Product: ${r.product_id?.name}</div>
      <div class="item-meta">Quantity: ${r.quantity_ml}ml | Amount: ₹${r.price}</div>
      <div style="margin-top: 12px; display: flex; gap: 8px;">
        <button class="btn btn-primary" onclick="approveRequest('${r._id}')">✓ Approve</button>
        <button class="btn btn-secondary" onclick="rejectRequest('${r._id}')">✗ Reject</button>
      </div>
    </div>
  `).join('');
}

async function approveRequest(requestId) {
  try {
    const response = await fetch(`${API_BASE}/operator/requests/${requestId}/approve`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${appState.token}` }
    });

    if (response.ok) {
      showNotification('Request approved!', 'success');
      setTimeout(() => loadDashboardData(), 500);
    } else {
      showNotification('Failed to approve request', 'error');
    }
  } catch (error) {
    showNotification(error.message, 'error');
  }
}

async function rejectRequest(requestId) {
  const reason = prompt('Rejection reason:');
  if (!reason) return;

  try {
    const response = await fetch(`${API_BASE}/operator/requests/${requestId}/reject`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${appState.token}`
      },
      body: JSON.stringify({ reason })
    });

    if (response.ok) {
      showNotification('Request rejected', 'success');
      setTimeout(() => loadDashboardData(), 500);
    } else {
      showNotification('Failed to reject request', 'error');
    }
  } catch (error) {
    showNotification(error.message, 'error');
  }
}

function displayTransactionLogs(logs) {
  const tbody = document.getElementById('logsTableBody');
  if (!tbody) return;
  
  if (!logs || logs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #999;">No transactions</td></tr>';
    return;
  }

  tbody.innerHTML = logs.slice(0, 20).map(log => `
    <tr>
      <td>${log.user_id?.name || 'Unknown'}</td>
      <td>${log.product_id?.name || 'Product'}</td>
      <td>₹${log.price}</td>
      <td><span class="status-badge status-${log.status}">${(log.status || 'pending').toUpperCase()}</span></td>
      <td>${new Date(log.created_at || log.createdAt).toLocaleDateString()}</td>
    </tr>
  `).join('');
}

// ============================================
// ADMIN DASHBOARD
// ============================================

function updateAdminAnalytics(analytics) {
  const usersEl = document.getElementById('adminTotalUsers');
  const refillsEl = document.getElementById('adminTotalRefills');
  const revenueEl = document.getElementById('adminTotalRevenue');
  const stationsEl = document.getElementById('adminTotalStations');
  const plasticEl = document.getElementById('adminPlasticSaved');
  
  if (usersEl) usersEl.textContent = analytics.totalUsers || 0;
  if (refillsEl) refillsEl.textContent = analytics.totalRefills || 0;
  if (revenueEl) revenueEl.textContent = `₹${(analytics.totalRevenue || 0) / 100000}L`;
  if (stationsEl) stationsEl.textContent = analytics.activeStations || 0;
  if (plasticEl) plasticEl.textContent = `${((analytics.plasticSavedKg || 0) / 1000).toFixed(2)} T`;
}

function displayBrands(brands) {
  const list = document.getElementById('brandsList');
  if (!list) return;
  
  list.innerHTML = brands.map(b => `
    <div class="transaction-item">
      <strong>${b.name}</strong> <small>(${b.category})</small>
    </div>
  `).join('');
}

function displayPendingStations(stations) {
  const list = document.getElementById('pendingStationsList');
  if (!list) return;
  
  if (!stations || stations.length === 0) {
    list.innerHTML = '<p style="text-align: center; color: #999;">No pending stations</p>';
    return;
  }

  list.innerHTML = stations.map(s => `
    <div class="station-item">
      <div class="item-header">
        <div class="item-title">${s.name}</div>
      </div>
      <div class="item-meta">Location: ${s.location}</div>
      <div class="item-meta">Operator: ${s.operator_id?.name}</div>
      <button class="btn btn-primary" onclick="approveStation('${s._id}')" style="margin-top: 12px; width: 100%;">✓ Approve Station</button>
    </div>
  `).join('');
}

async function approveStation(stationId) {
  try {
    const response = await fetch(`${API_BASE}/admin/stations/${stationId}/approve`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${appState.token}` }
    });

    if (response.ok) {
      showNotification('Station approved!', 'success');
      setTimeout(() => loadDashboardData(), 500);
    } else {
      showNotification('Failed to approve station', 'error');
    }
  } catch (error) {
    showNotification(error.message, 'error');
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function toggleDarkMode() {
  appState.darkMode = !appState.darkMode;
  localStorage.setItem('darkMode', appState.darkMode);
  if (appState.darkMode) {
    enableDarkMode();
  } else {
    disableDarkMode();
  }
}

function enableDarkMode() {
  document.body.classList.add('dark-mode');
}

function disableDarkMode() {
  document.body.classList.remove('dark-mode');
}

function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.classList.toggle('collapsed');
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  showNotification('Logged out successfully', 'success');
  setTimeout(() => {
    window.location.href = '/';
  }, 500);
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
    color: white;
    border-radius: 4px;
    z-index: 9999;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    font-size: 14px;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.style.display = 'none';
}

// Close modals when clicking outside
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
  }
});

console.log('✅ Script.js fully loaded and ready!');
