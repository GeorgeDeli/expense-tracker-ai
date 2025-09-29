# 💰 Expense Tracker

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. Track your personal finances with an intuitive interface, powerful analytics, and comprehensive expense management features.

## 🚀 Features

### Core Functionality
- **Add Expenses**: Easy-to-use form with validation for adding new expenses
- **View & Manage**: Comprehensive expense list with search and filter capabilities
- **Edit & Delete**: Full CRUD operations for expense management
- **Categories**: Pre-defined categories (Food, Transportation, Entertainment, Shopping, Bills, Other)
- **Data Persistence**: Uses localStorage for demo purposes (easily replaceable with database)

### Dashboard & Analytics
- **Financial Overview**: Summary cards showing total spending, monthly totals, and averages
- **Category Insights**: Visual breakdown of spending by category with percentages
- **Recent Expenses**: Quick view of latest transactions
- **Monthly Trends**: Track spending patterns over time
- **Spending Insights**: Key metrics and statistics

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations
- **Form Validation**: Comprehensive client-side validation with helpful error messages
- **Date Picker**: Easy date selection with validation (no future dates)
- **Search & Filter**: Find expenses by description, category, or date range
- **Export Options**: Export expense data to CSV format

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Modern React**: Uses React hooks and modern patterns
- **Performance**: Optimized for fast loading and smooth interactions
- **Error Handling**: Graceful error handling with user feedback
- **Loading States**: Visual feedback during data operations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect, custom hooks)
- **Data Storage**: localStorage (for demo - easily replaceable)
- **Development**: ESLint for code quality

## 📦 Installation & Running

1. **Navigate to the project directory**:
   ```bash
   cd expense-tracker-ai
   ```

2. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## 🖥️ Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production application
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality checks

## 📱 How to Use the Application

### Getting Started
1. **Dashboard**: Start at the dashboard to see an overview of your finances
2. **Add Expense**: Click "Add Expense" to record a new transaction
3. **View Expenses**: Navigate to "Expenses" to see all your transactions
4. **Analytics**: Check "Analytics" for detailed insights

### Adding Expenses
1. Navigate to "Add Expense" or click the "Add Expense" button
2. Fill in the required fields:
   - **Amount**: Enter the expense amount (must be positive)
   - **Category**: Select from predefined categories
   - **Description**: Add a meaningful description (3-100 characters)
   - **Date**: Select the expense date (cannot be in the future)
3. Click "Add Expense" to save

### Managing Expenses
1. Go to the "Expenses" page
2. **Search**: Use the search box to find expenses by description or category
3. **Filter**: Filter by category, date range, or both
4. **Edit**: Click "Edit" on any expense to modify it
5. **Delete**: Click "Delete" to remove an expense (with confirmation)
6. **Export**: Click "Export CSV" to download your expense data

### Using Filters
- **Search**: Type in the search box to find expenses by description or category
- **Category Filter**: Select a specific category or "All Categories"
- **Date Range**: Set start and/or end dates to filter by time period
- **Clear Filters**: Reset all filters to view all expenses

### Analytics & Insights
- **Summary Cards**: View total expenses, monthly spending, averages, and top categories
- **Category Breakdown**: See visual representation of spending by category
- **Monthly Trends**: Track how your spending changes over time
- **Spending Insights**: Get key metrics about your financial habits

## 🧪 Testing All Features

### 1. Navigation
- ✅ Test navigation between Dashboard, Add Expense, Expenses, and Analytics pages
- ✅ Verify mobile responsive navigation menu

### 2. Adding Expenses
- ✅ Test form validation (empty fields, invalid amounts, future dates)
- ✅ Test successful expense creation
- ✅ Verify redirect to expenses page after creation

### 3. Expense Management
- ✅ Test search functionality
- ✅ Test category filtering
- ✅ Test date range filtering
- ✅ Test edit functionality
- ✅ Test delete functionality with confirmation
- ✅ Test CSV export

### 4. Dashboard & Analytics
- ✅ Verify summary cards display correct data
- ✅ Test category chart visualization
- ✅ Verify recent expenses display
- ✅ Test analytics page insights

### 5. Responsive Design
- ✅ Test on desktop (1200px+)
- ✅ Test on tablet (768px-1199px)
- ✅ Test on mobile (320px-767px)

## 🎨 Design Principles

- **Professional**: Clean, modern design suitable for financial applications
- **Intuitive**: Easy-to-understand navigation and clear user flows
- **Responsive**: Consistent experience across all device sizes
- **Accessible**: Proper contrast ratios and keyboard navigation
- **Fast**: Optimized for performance with minimal loading times

## 📊 Data Export

The application supports exporting expense data in CSV format:
- Navigate to the Expenses page
- Click "Export CSV" to download all visible expenses
- The exported file includes: Date, Category, Description, and Amount
- File is automatically named with the current date

## 🚀 Production Deployment

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Start production server**:
   ```bash
   npm start
   ```

For deployment to platforms like Vercel, Netlify, or other hosting services, follow their specific Next.js deployment guides.

## 📝 License

This project is for demonstration purposes. Feel free to use it as a starting point for your own expense tracking application.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
