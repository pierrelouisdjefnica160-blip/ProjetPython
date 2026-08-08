import React from 'react';
import { LayoutDashboard, Receipt, Tag, PlusCircle, Wallet } from 'lucide-react';

interface NavbarProps {
  activeTab: 'dashboard' | 'transactions' | 'categories';
  setActiveTab: (tab: 'dashboard' | 'transactions' | 'categories') => void;
  onOpenNewTransaction: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenNewTransaction,
}) => {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="brand flex items-center gap-3">
          <div className="logo-badge">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="brand-title">Suivi de Budget Personnel</h1>
            <p className="brand-subtitle">Projet CRUD  (FastAPI + React)</p>
          </div>
        </div>

        <nav className="nav-tabs">
          <button
            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
            <span className="student-tag tag-e3"></span>
          </button>

          <button
            className={`nav-tab ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            <Receipt className="w-4 h-4" />
            <span>Transactions</span>
            <span className="student-tag tag-e2"></span>
          </button>

          <button
            className={`nav-tab ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            <Tag className="w-4 h-4" />
            <span>Catégories</span>
            <span className="student-tag tag-e2"></span>
          </button>
        </nav>

        <div className="header-actions">
          <button className="btn btn-primary" onClick={onOpenNewTransaction}>
            <PlusCircle className="w-4 h-4" />
            <span>Nouvelle Transaction</span>
          </button>
        </div>
      </div>
    </header>
  );
};
