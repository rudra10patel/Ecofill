# 🎨 UI/UX Color Reference & Customization Guide

## 🎭 Color Palette

### Light Mode (Default)
```css
--primary: #0F3D3E        /* Deep Teal - Main color */
--accent: #00C897         /* Bright Mint - Action/highlight */
--background: #F8FAF9     /* Soft Off-white - Page background */
--card: rgba(255,255,255,0.7)  /* Glassmorphism */
--highlight: #A3E635      /* Lime Green - Secondary accent */
--text: #1F2937           /* Dark Gray - Main text */
--text-light: #6B7280     /* Medium Gray - Secondary text */
--border: rgba(0,0,0,0.1) /* Subtle borders */
```

### Dark Mode
```css
--dark-primary: #0A2F30       /* Darker teal */
--dark-background: #0F1419    /* Almost black */
--dark-card: rgba(30,41,59,0.8)  /* Darker glassmorphism */
--dark-text: #E5E7EB          /* Light text */
--dark-text-light: #9CA3AF    /* Medium light text */
--dark-border: rgba(255,255,255,0.1)
```

## 📊 UI Components

### Buttons
- **Primary**: Gradient (Primary → Accent) + Shadow
- **Secondary**: Transparent border
- **Danger**: Red text only

### Cards
- Glassmorphism with backdrop blur
- 1px border with 0.3 opacity
- Smooth hover lift effect

### Status Badges
- Pending: Orange
- Approved: Green
- Rejected: Red
- Completed: Blue

## 🎨 How to Customize

### Change Primary Color
1. Open `public/styles.css`
2. Find `:root { --primary: #0F3D3E }`
3. Replace `#0F3D3E` with your color
   - Example: `#1e40af` (blue)
   - Example: `#7c3aed` (purple)

### Change Accent Color
Find `--accent: #00C897` and change to:
- `#10b981` (Emerald)
- `#0ea5e9` (Sky Blue)
- `#f59e0b` (Amber)

### Change Font
Find in `styles.css`:
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', ...
```

Replace with:
```css
font-family: 'Inter', 'Poppins', 'Roboto', sans-serif;
```

## 🌐 Component Library Reference

### Form Elements
All forms automatically styled with:
- Consistent padding
- Focus states with accent color
- Dark mode support
- Rounded corners (12px)

### Tables
Data tables with:
- Striped rows
- Hover effects
- Status badges
- Responsive overflow

### Modals
- Fade-in animation
- Centered positioning
- Glassmorphic styling
- Click-outside to close

## 💡 Design Principles Used

1. **Glassmorphism** - Frosted glass effect for modern look
2. **Soft Shadows** - Subtle elevation, not harsh shadows
3. **Rounded Corners** - 12-16px for friendly feel
4. **Smooth Transitions** - 0.2-0.3s for responsive feel
5. **Consistent Spacing** - 8px/16px/24px system
6. **Accessibility** - Good contrast, readable fonts

---

See README.md for full documentation
