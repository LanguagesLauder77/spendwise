import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PlusCircle, Wallet, TrendingUp, TrendingDown, Calendar,
  Search, Filter, Download, Trash2, Edit3, X, Check,
  Coffee, ShoppingBag, Car, Home, Utensils, Film, Heart,
  Smartphone, Zap, MoreHorizontal, PieChart,
  BarChart3, ArrowUpRight, ArrowDownRight, IndianRupee,
  LogOut, Mail, Lock, User, Loader2, Cloud, CloudOff
} from 'lucide-react';
import { supabase } from './supabaseClient';

// Category configuration with icons and colors
const CATEGORIES = {
  food: { icon: Utensils, color: '#FF6B6B', label: 'Food & Dining' },
  transport: { icon: Car, color: '#4ECDC4', label: 'Transport' },
  shopping: { icon: ShoppingBag, color: '#A66CFF', label: 'Shopping' },
  entertainment: { icon: Film, color: '#FFD93D', label: 'Entertainment' },
  utilities: { icon: Zap, color: '#6BCB77', label: 'Utilities' },
  health: { icon: Heart, color: '#FF8FA3', label: 'Health' },
  home: { icon: Home, color: '#748FFC', label: 'Home & Rent' },
  coffee: { icon: Coffee, color: '#C4A484', label: 'Coffee & Snacks' },
  mobile: { icon: Smartphone, color: '#45B7D1', label: 'Mobile & Internet' },
  other: { icon: MoreHorizontal, color: '#95A5A6', label: 'Other' }
};

// Format currency in Indian Rupees
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

// Format date
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  
  return date.toLocaleDateString('en-IN', { 
    day: 'numeric', 
    month: 'short',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
  });
};

// Auth Component
const AuthScreen = ({ onAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        onAuth(data.user);
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name }
          }
        });
        if (error) throw error;
        if (data.user && !data.session) {
          setMessage('Check your email to confirm your account!');
        } else {
          onAuth(data.user);
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <motion.div 
        className="auth-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="auth-header">
          <div className="auth-logo">
            <Wallet size={40} />
            <h1>SpendWise</h1>
          </div>
          <p>Track your expenses, save more money</p>
        </div>

        <div className="auth-tabs">
          <button 
            className={`auth-tab ${isLogin ? 'active' : ''}`}
            onClick={() => { setIsLogin(true); setError(''); setMessage(''); }}
          >
            Login
          </button>
          <button 
            className={`auth-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => { setIsLogin(false); setError(''); setMessage(''); }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="input-group">
              <User size={20} />
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required={!isLogin}
              />
            </div>
          )}
          
          <div className="input-group">
            <Mail size={20} />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <Lock size={20} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {error && <div className="auth-error">{error}</div>}
          {message && <div className="auth-message">{message}</div>}

          <motion.button
            type="submit"
            className="auth-submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            {loading ? (
              <Loader2 size={20} className="spinner" />
            ) : (
              isLogin ? 'Login' : 'Create Account'
            )}
          </motion.button>
        </form>

        <div className="auth-footer">
          <Cloud size={16} />
          <span>Your data syncs securely to the cloud</span>
        </div>
      </motion.div>
    </div>
  );
};

// Quick Amount Button Component
const QuickAmountButton = ({ amount, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => onClick(amount)}
    className="quick-amount-btn"
  >
    ₹{amount}
  </motion.button>
);

// Category Pill Component
const CategoryPill = ({ category, selected, onClick }) => {
  const cat = CATEGORIES[category];
  const Icon = cat.icon;
  
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`category-pill ${selected ? 'selected' : ''}`}
      style={{ 
        '--cat-color': cat.color,
        backgroundColor: selected ? cat.color : 'transparent',
        borderColor: cat.color
      }}
    >
      <Icon size={16} />
      <span>{cat.label}</span>
    </motion.button>
  );
};

// Expense Card Component
const ExpenseCard = ({ expense, onDelete, onEdit, deleting }) => {
  const cat = CATEGORIES[expense.category];
  const Icon = cat.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className={`expense-card ${deleting ? 'deleting' : ''}`}
    >
      <div className="expense-icon" style={{ backgroundColor: `${cat.color}20`, color: cat.color }}>
        <Icon size={20} />
      </div>
      <div className="expense-details">
        <h4>{expense.description || cat.label}</h4>
        <span className="expense-meta">
          {formatDate(expense.date)} • {cat.label}
        </span>
      </div>
      <div className="expense-amount">
        <span>{formatCurrency(expense.amount)}</span>
        <div className="expense-actions">
          <button onClick={() => onEdit(expense)} className="action-btn edit">
            <Edit3 size={14} />
          </button>
          <button onClick={() => onDelete(expense.id)} className="action-btn delete">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Stats Card Component
const StatsCard = ({ title, value, icon: Icon, trend, color }) => (
  <motion.div 
    className="stats-card"
    whileHover={{ y: -4 }}
    style={{ '--accent': color }}
  >
    <div className="stats-icon">
      <Icon size={24} />
    </div>
    <div className="stats-content">
      <span className="stats-title">{title}</span>
      <span className="stats-value">{value}</span>
      {trend !== undefined && (
        <span className={`stats-trend ${trend >= 0 ? 'up' : 'down'}`}>
          {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(trend)}% vs last month
        </span>
      )}
    </div>
  </motion.div>
);

// Mini Chart Component
const MiniChart = ({ data }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  
  return (
    <div className="mini-chart">
      {data.map((item, i) => (
        <div key={i} className="chart-bar-container">
          <motion.div 
            className="chart-bar"
            initial={{ height: 0 }}
            animate={{ height: `${(item.value / max) * 100}%` }}
            transition={{ delay: i * 0.05 }}
            style={{ backgroundColor: item.color }}
          />
          <span className="chart-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

// Category Breakdown Component
const CategoryBreakdown = ({ expenses }) => {
  const breakdown = useMemo(() => {
    const totals = {};
    expenses.forEach(exp => {
      totals[exp.category] = (totals[exp.category] || 0) + Number(exp.amount);
    });
    
    return Object.entries(totals)
      .map(([category, amount]) => ({
        category,
        amount,
        color: CATEGORIES[category]?.color || '#95A5A6',
        label: CATEGORIES[category]?.label || 'Other'
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses]);

  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);

  if (breakdown.length === 0) return null;

  return (
    <div className="category-breakdown">
      <h3><PieChart size={20} /> Spending by Category</h3>
      <div className="breakdown-bars">
        {breakdown.map((item, i) => (
          <motion.div 
            key={item.category}
            className="breakdown-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="breakdown-header">
              <span className="breakdown-label" style={{ color: item.color }}>
                {item.label}
              </span>
              <span className="breakdown-amount">{formatCurrency(item.amount)}</span>
            </div>
            <div className="breakdown-bar-bg">
              <motion.div 
                className="breakdown-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${(item.amount / total) * 100}%` }}
                style={{ backgroundColor: item.color }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expenses, setExpenses] = useState([]);
  const [syncing, setSyncing] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form state
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Check auth state on mount
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch expenses when user logs in
  useEffect(() => {
    if (user) {
      fetchExpenses();
    } else {
      setExpenses([]);
    }
  }, [user]);

  const fetchExpenses = async () => {
    setSyncing(true);
    try {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('date', { ascending: false });
      
      if (error) throw error;
      setExpenses(data || []);
    } catch (err) {
      console.error('Error fetching expenses:', err);
    } finally {
      setSyncing(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setExpenses([]);
  };

  // Calculate statistics
  const stats = useMemo(() => {
    const now = new Date();
    const thisMonth = expenses.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    
    const lastMonth = expenses.filter(e => {
      const d = new Date(e.date);
      const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      return d.getMonth() === lastMonthDate.getMonth() && d.getFullYear() === lastMonthDate.getFullYear();
    });

    const thisMonthTotal = thisMonth.reduce((sum, e) => sum + Number(e.amount), 0);
    const lastMonthTotal = lastMonth.reduce((sum, e) => sum + Number(e.amount), 0);
    const trend = lastMonthTotal ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal * 100).toFixed(0) : 0;

    const today = expenses.filter(e => e.date === now.toISOString().split('T')[0]);
    const todayTotal = today.reduce((sum, e) => sum + Number(e.amount), 0);

    // Last 7 days for chart
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayExpenses = expenses.filter(e => e.date === dateStr);
      const total = dayExpenses.reduce((sum, e) => sum + Number(e.amount), 0);
      last7Days.push({
        label: d.toLocaleDateString('en-IN', { weekday: 'short' }).charAt(0),
        value: total,
        color: '#6366F1'
      });
    }

    return { thisMonthTotal, trend, todayTotal, transactionCount: thisMonth.length, last7Days };
  }, [expenses]);

  // Filter expenses
  const filteredExpenses = useMemo(() => {
    return expenses
      .filter(e => {
        const matchesSearch = e.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             CATEGORIES[e.category]?.label.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = filterCategory === 'all' || e.category === filterCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [expenses, searchQuery, filterCategory]);

  // Group expenses by date
  const groupedExpenses = useMemo(() => {
    const groups = {};
    filteredExpenses.forEach(expense => {
      const dateKey = expense.date;
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(expense);
    });
    return Object.entries(groups).sort((a, b) => new Date(b[0]) - new Date(a[0]));
  }, [filteredExpenses]);

  const resetForm = () => {
    setAmount('');
    setDescription('');
    setCategory('food');
    setDate(new Date().toISOString().split('T')[0]);
    setEditingExpense(null);
  };

  const handleAddExpense = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    setSaving(true);

    try {
      if (editingExpense) {
        // Update existing expense
        const { error } = await supabase
          .from('expenses')
          .update({
            amount: parseFloat(amount),
            description,
            category,
            date
          })
          .eq('id', editingExpense.id);

        if (error) throw error;
        
        setExpenses(prev => prev.map(e => 
          e.id === editingExpense.id 
            ? { ...e, amount: parseFloat(amount), description, category, date }
            : e
        ));
      } else {
        // Insert new expense
        const { data, error } = await supabase
          .from('expenses')
          .insert({
            user_id: user.id,
            amount: parseFloat(amount),
            description,
            category,
            date
          })
          .select()
          .single();

        if (error) throw error;
        setExpenses(prev => [data, ...prev]);
      }

      resetForm();
      setShowAddModal(false);
    } catch (err) {
      console.error('Error saving expense:', err);
      alert('Failed to save expense. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setAmount(expense.amount.toString());
    setDescription(expense.description || '');
    setCategory(expense.category);
    setDate(expense.date);
    setShowAddModal(true);
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setExpenses(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      console.error('Error deleting expense:', err);
      alert('Failed to delete expense. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Category', 'Description', 'Amount'];
    const rows = expenses.map(e => [
      e.date,
      CATEGORIES[e.category]?.label || e.category,
      e.description || '',
      e.amount
    ]);
    
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Show loading state
  if (loading) {
    return (
      <div className="loading-screen">
        <Loader2 size={40} className="spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  // Show auth screen if not logged in
  if (!user) {
    return <AuthScreen onAuth={setUser} />;
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Wallet size={28} />
            <span>SpendWise</span>
          </div>
          <div className="header-actions">
            <div className="sync-status">
              {syncing ? (
                <><Loader2 size={16} className="spinner" /> Syncing...</>
              ) : (
                <><Cloud size={16} /> Synced</>
              )}
            </div>
            <button className="export-btn" onClick={exportToCSV}>
              <Download size={18} />
              Export
            </button>
            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Welcome message */}
        <div className="welcome-bar">
          <span>Welcome, {user.user_metadata?.name || user.email?.split('@')[0]}!</span>
        </div>

        {/* Stats Section */}
        <section className="stats-section">
          <StatsCard 
            title="This Month" 
            value={formatCurrency(stats.thisMonthTotal)}
            icon={Calendar}
            trend={parseInt(stats.trend)}
            color="#6366F1"
          />
          <StatsCard 
            title="Today's Spending" 
            value={formatCurrency(stats.todayTotal)}
            icon={TrendingDown}
            color="#F59E0B"
          />
          <StatsCard 
            title="Transactions" 
            value={stats.transactionCount}
            icon={BarChart3}
            color="#10B981"
          />
        </section>

        {/* Chart Section */}
        <section className="chart-section">
          <div className="weekly-chart">
            <h3><TrendingUp size={20} /> Last 7 Days</h3>
            <MiniChart data={stats.last7Days} />
          </div>
          {expenses.length > 0 && <CategoryBreakdown expenses={expenses} />}
        </section>

        {/* Transactions Section */}
        <section className="transactions-section">
          <div className="section-header">
            <h2>Recent Transactions</h2>
            <div className="search-filter">
              <div className="search-box">
                <Search size={18} />
                <input 
                  type="text"
                  placeholder="Search expenses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button 
                className={`filter-btn ${showFilters ? 'active' : ''}`}
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={18} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div 
                className="filter-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <button 
                  className={`filter-chip ${filterCategory === 'all' ? 'active' : ''}`}
                  onClick={() => setFilterCategory('all')}
                >
                  All
                </button>
                {Object.entries(CATEGORIES).map(([key, cat]) => (
                  <button 
                    key={key}
                    className={`filter-chip ${filterCategory === key ? 'active' : ''}`}
                    onClick={() => setFilterCategory(key)}
                    style={{ '--chip-color': cat.color }}
                  >
                    {cat.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="transactions-list">
            {groupedExpenses.length === 0 ? (
              <div className="empty-state">
                <Wallet size={48} />
                <h3>No expenses yet</h3>
                <p>Start tracking your spending by adding your first expense</p>
              </div>
            ) : (
              groupedExpenses.map(([date, exps]) => (
                <div key={date} className="date-group">
                  <div className="date-header">
                    <span>{formatDate(date)}</span>
                    <span className="date-total">
                      {formatCurrency(exps.reduce((sum, e) => sum + Number(e.amount), 0))}
                    </span>
                  </div>
                  <AnimatePresence>
                    {exps.map(expense => (
                      <ExpenseCard 
                        key={expense.id}
                        expense={expense}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                        deleting={deletingId === expense.id}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {/* Floating Add Button */}
      <motion.button
        className="fab"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => { resetForm(); setShowAddModal(true); }}
      >
        <PlusCircle size={28} />
      </motion.button>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setShowAddModal(false); resetForm(); }}
          >
            <motion.div 
              className="modal"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>{editingExpense ? 'Edit Expense' : 'Add Expense'}</h2>
                <button className="close-btn" onClick={() => { setShowAddModal(false); resetForm(); }}>
                  <X size={24} />
                </button>
              </div>

              <div className="modal-body">
                {/* Amount Input */}
                <div className="amount-input-section">
                  <div className="amount-input-wrapper">
                    <IndianRupee size={32} className="rupee-icon" />
                    <input
                      type="number"
                      className="amount-input"
                      placeholder="0"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      autoFocus
                    />
                  </div>
                  <div className="quick-amounts">
                    {[50, 100, 200, 500, 1000, 2000].map(amt => (
                      <QuickAmountButton 
                        key={amt} 
                        amount={amt} 
                        onClick={(val) => setAmount(val.toString())}
                      />
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="form-group">
                  <label>Description (optional)</label>
                  <input
                    type="text"
                    placeholder="What did you spend on?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {/* Date */}
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>

                {/* Category Selection */}
                <div className="form-group">
                  <label>Category</label>
                  <div className="category-grid">
                    {Object.entries(CATEGORIES).map(([key]) => (
                      <CategoryPill
                        key={key}
                        category={key}
                        selected={category === key}
                        onClick={() => setCategory(key)}
                      />
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  className="submit-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddExpense}
                  disabled={!amount || parseFloat(amount) <= 0 || saving}
                >
                  {saving ? (
                    <Loader2 size={20} className="spinner" />
                  ) : (
                    <>
                      <Check size={20} />
                      {editingExpense ? 'Update Expense' : 'Add Expense'}
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
