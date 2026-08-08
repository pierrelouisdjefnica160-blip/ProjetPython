import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { TransactionList } from './components/TransactionList';
import { CategoryManager } from './components/CategoryManager';
import { TransactionFormModal } from './components/TransactionFormModal';

import type {
  Categorie,
  Transaction,
  StatistiqueMensuelle,
  StatistiqueCategorie,
  TransactionFiltersState,
  TransactionCreate,
} from './types';

import {
  fetchCategories,
  fetchTransactions,
  fetchMonthlyStats,
  fetchCategoryStats,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  createCategory,
  updateCategory,
  deleteCategory,
} from './services/api';

import { AlertCircle, RefreshCw } from 'lucide-react';
import './index.css';

export function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions' | 'categories'>('dashboard');

  const [categories, setCategories] = useState<Categorie[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [monthlyStats, setMonthlyStats] = useState<StatistiqueMensuelle[]>([]);
  const [categoryStats, setCategoryStats] = useState<StatistiqueCategorie[]>([]);

  const [filters, setFilters] = useState<TransactionFiltersState>({});

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load Initial Data
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [catsRes, transRes, monthlyRes, catStatsRes] = await Promise.all([
        fetchCategories(),
        fetchTransactions(filters),
        fetchMonthlyStats(),
        fetchCategoryStats(),
      ]);

      setCategories(catsRes);
      setTransactions(transRes);
      setMonthlyStats(monthlyRes);
      setCategoryStats(catStatsRes);
    } catch (err: any) {
      setError(
        'Impossible de se connecter au serveur Backend FastAPI (http://localhost:8001). Assurez-vous qu\'il est bien lancé.'
      );
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Reset Filters
  const handleResetFilters = () => {
    setFilters({});
  };

  // Create or Update Transaction
  const handleSaveTransaction = async (data: TransactionCreate, id?: number) => {
    if (id) {
      await updateTransaction(id, data);
    } else {
      await createTransaction(data);
    }
    await loadData();
  };

  // Delete Transaction
  const handleDeleteTransaction = async (id: number) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette transaction ?')) {
      await deleteTransaction(id);
      await loadData();
    }
  };

  // Create Category
  const handleCreateCategory = async (catData: { nom: string; couleur: string }) => {
    await createCategory(catData);
    await loadData();
  };

  // Update Category
  const handleUpdateCategory = async (id: number, catData: { nom?: string; couleur?: string }) => {
    await updateCategory(id, catData);
    await loadData();
  };

  // Delete Category
  const handleDeleteCategory = async (id: number) => {
    await deleteCategory(id);
    await loadData();
  };

  const openAddModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const openEditModal = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  return (
    <div className="app-layout">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenNewTransaction={openAddModal}
      />

      <main className="main-content">
        {error && (
          <div className="alert alert-error mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={loadData}>
              <RefreshCw className="w-4 h-4" />
              <span>Réessayer</span>
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Chargement des données financières...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <DashboardView
                monthlyStats={monthlyStats}
                categoryStats={categoryStats}
                recentTransactions={transactions}
                onNavigateTransactions={() => setActiveTab('transactions')}
              />
            )}

            {activeTab === 'transactions' && (
              <TransactionList
                transactions={transactions}
                categories={categories}
                filters={filters}
                setFilters={setFilters}
                onResetFilters={handleResetFilters}
                onEdit={openEditModal}
                onDelete={handleDeleteTransaction}
                onOpenAddModal={openAddModal}
              />
            )}

            {activeTab === 'categories' && (
              <CategoryManager
                categories={categories}
                onCreateCategory={handleCreateCategory}
                onUpdateCategory={handleUpdateCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            )}
          </>
        )}
      </main>

      <TransactionFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSaveTransaction}
        categories={categories}
        initialData={editingTransaction}
      />
    </div>
  );
}

export default App;
