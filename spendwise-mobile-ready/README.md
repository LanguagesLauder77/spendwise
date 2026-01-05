# 💰 SpendWise - Personal Finance Tracker

A beautiful, fast, and offline-capable expense tracking app built with React. Track your daily spending with ease!

![SpendWise Preview](https://via.placeholder.com/800x400/0A0A0F/6366F1?text=SpendWise)

## ✨ Features

- **Quick Expense Entry** - Add expenses in seconds with quick amount buttons
- **10 Categories** - Food, Transport, Shopping, Entertainment, Utilities, Health, Home, Coffee, Mobile, Other
- **Dashboard Analytics** - Visual breakdown of spending by category
- **7-Day Chart** - See your spending pattern for the last week
- **Search & Filter** - Find expenses easily by description or category
- **Edit & Delete** - Manage your expenses with ease
- **Export to CSV** - Download your data for external use
- **Dark Mode UI** - Beautiful, eye-friendly dark interface
- **Fully Responsive** - Works perfectly on mobile and desktop
- **Offline Storage** - Data persists in browser localStorage (no backend needed!)
- **Indian Rupee** - Formatted for ₹ currency

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🌐 Free Hosting Options

### Option 1: Vercel (Recommended - Easiest)

1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign up with GitHub
3. Click "New Project" → Import your repository
4. Vercel auto-detects Vite and deploys!
5. Your app is live at `your-project.vercel.app`

**One-Click Deploy:**
```bash
npm i -g vercel
vercel
```

### Option 2: Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign up
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repo
5. Build command: `npm run build`
6. Publish directory: `dist`

**One-Click Deploy:**
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages

1. Add to `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```

2. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

3. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

### Option 4: Cloudflare Pages

1. Push to GitHub
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Create project → Connect GitHub
4. Build command: `npm run build`
5. Output directory: `dist`

## 📱 How to Use

1. **Add Expense**: Click the floating ➕ button
2. **Enter Amount**: Type or use quick buttons (₹50, ₹100, ₹200, etc.)
3. **Add Description**: (Optional) What did you spend on?
4. **Pick Category**: Select from 10 categories
5. **Set Date**: Defaults to today
6. **Save**: Click "Add Expense"

### Other Actions
- **Search**: Use the search bar to find expenses
- **Filter**: Click filter icon to filter by category
- **Edit**: Hover on expense → Click edit icon
- **Delete**: Hover on expense → Click trash icon
- **Export**: Click "Export" to download CSV

## 🔧 Tech Stack

- **React 18** - UI Framework
- **Vite** - Build Tool
- **Framer Motion** - Animations
- **Lucide Icons** - Beautiful icons
- **localStorage** - Data persistence

## 📊 Data Storage

All data is stored in your browser's localStorage. This means:
- ✅ No backend required
- ✅ No account needed
- ✅ Data stays on your device
- ⚠️ Clearing browser data will delete expenses
- 💡 Use Export regularly to backup your data

## 🎨 Customization

### Change Currency
In `App.jsx`, modify the `formatCurrency` function:
```js
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD', // Change to your currency
  }).format(amount);
};
```

### Add Categories
In `App.jsx`, add to the `CATEGORIES` object:
```js
const CATEGORIES = {
  // ... existing categories
  gym: { icon: Dumbbell, color: '#FF5733', label: 'Gym & Fitness' },
};
```

## 📄 License

MIT License - Feel free to use and modify!

---

Made with ❤️ for easy expense tracking
