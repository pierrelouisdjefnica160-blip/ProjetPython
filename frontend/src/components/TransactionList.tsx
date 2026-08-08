import React from 'react';
import type { Transaction, Categorie, TransactionFiltersState } from '../types';
import { TransactionFilters } from './TransactionFilters';
import { Edit2, Trash2, Calendar, PlusCircle } from 'lucide-react';
import { getColorHex } from '../utils/colors';

interface TransactionListProps {
  transactions: Transaction[];
  categories: Categorie[];
  filters: TransactionFiltersState;
  setFilters: React.Dispatch<React.SetStateAction<TransactionFiltersState>>;
  onResetFilters: () => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
  onOpenAddModal: () => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  categories,
  filters,
  setFilters,
  onResetFilters,
  onEdit,
  onDelete,
  onOpenAddModal,
}) => {
  return (
    <div className="space-y-6">
      {/* Header and Add Action */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Gestion des Transactions</h2>
            <span className="student-badge-pill pill-e2">Étudiant 2 (Liste & Saisie)</span>
          </div>
          <p className="text-muted text-sm">
            Visualisez, filtrez, modifiez ou supprimez l'ensemble de vos opérations.
          </p>
        </div>
        <button className="btn btn-primary" onClick={onOpenAddModal}>
          <PlusCircle className="w-4 h-4" />
          <span>Nouvelle Transaction</span>
        </button>
      </div>

      {/* Filters Card */}
      <TransactionFilters
        filters={filters}
        setFilters={setFilters}
        categories={categories}
        onResetFilters={onResetFilters}
      />

      {/* Transactions Table Card */}
      <div className="section-card">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Catégorie</th>
                <th>Note / Description</th>
                <th className="text-right">Montant</th>
                <th className="text-center" style={{ width: '100px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td className="font-medium whitespace-nowrap">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-muted" />
                      {t.date}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${t.type.toLowerCase() === 'revenu' ? 'badge-revenu' : 'badge-depense'}`}>
                      {t.type}
                    </span>
                  </td>
                  <td>
                    {t.categorie ? (
                      <span
                        className="category-pill"
                        style={{
                          backgroundColor: `${getColorHex(t.categorie.couleur)}20`,
                          color: getColorHex(t.categorie.couleur),
                          borderColor: `${getColorHex(t.categorie.couleur)}40`,
                        }}
                      >
                        <span className="category-dot" style={{ backgroundColor: getColorHex(t.categorie.couleur) }} />
                        {t.categorie.nom}
                      </span>
                    ) : (
                      <span className="text-muted">Non classée</span>
                    )}
                  </td>

                  <td className="text-muted">{t.note || '—'}</td>
                  <td
                    className={`text-right font-bold whitespace-nowrap ${t.type.toLowerCase() === 'revenu' ? 'text-income' : 'text-expense'
                      }`}
                  >
                    {t.type.toLowerCase() === 'revenu' ? '+' : '-'}{t.montant.toFixed(2)} €
                  </td>
                  <td>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="action-btn edit-btn"
                        title="Modifier"
                        onClick={() => onEdit(t)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        title="Supprimer"
                        onClick={() => onDelete(t.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-muted">
                    Aucune transaction ne correspond à vos critères de recherche.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
