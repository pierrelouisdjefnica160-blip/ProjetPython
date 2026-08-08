import React from 'react';
import type { Categorie, TransactionFiltersState } from '../types';
import { Search, Filter, RotateCcw } from 'lucide-react';

interface TransactionFiltersProps {
  filters: TransactionFiltersState;
  setFilters: React.Dispatch<React.SetStateAction<TransactionFiltersState>>;
  categories: Categorie[];
  onResetFilters: () => void;
}

export const TransactionFilters: React.FC<TransactionFiltersProps> = ({
  filters,
  setFilters,
  categories,
  onResetFilters,
}) => {
  return (
    <div className="filters-card">
      <div className="filters-header">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary" />
          <span className="font-semibold text-sm">Filtres de recherche</span>
        </div>
        <span className="student-badge-pill pill-e2">Étudiant 2 (Filtres)</span>
      </div>

      <div className="filters-grid">
        {/* Recherche texte */}
        <div className="form-group">
          <label className="form-label">Recherche</label>
          <div className="input-icon-wrapper">
            <Search className="input-icon" />
            <input
              type="text"
              className="form-input with-icon"
              placeholder="Note ou libellé..."
              value={filters.search || ''}
              onChange={(e: { target: { value: any; }; }) => setFilters((prev: any) => ({ ...prev, search: e.target.value }))}
            />
          </div>
        </div>

        {/* Filtrer par Catégorie */}
        <div className="form-group">
          <label className="form-label">Catégorie</label>
          <select
            className="form-select"
            value={filters.categorie_id || ''}
            onChange={(e: { target: { value: any; }; }) =>
              setFilters((prev: any) => ({
                ...prev,
                categorie_id: e.target.value ? Number(e.target.value) : '',
              }))
            }
          >
            <option value="">Toutes les catégories</option>
            {categories.map((cat: { id: any; nom: any; }) => (
              <option key={cat.id} value={cat.id}>
                {cat.nom}
              </option>
            ))}
          </select>
        </div>

        {/* Filtrer par Type */}
        <div className="form-group">
          <label className="form-label">Type</label>
          <select
            className="form-select"
            value={filters.type || ''}
            onChange={(e: { target: { value: any; }; }) => setFilters((prev: any) => ({ ...prev, type: e.target.value }))}
          >
            <option value="">Tous les types</option>
            <option value="revenu">Revenus uniquement</option>
            <option value="dépense">Dépenses uniquement</option>
          </select>
        </div>

        {/* Date Début */}
        <div className="form-group">
          <label className="form-label">Date Début</label>
          <input
            type="date"
            className="form-input"
            value={filters.start_date || ''}
            onChange={(e: { target: { value: any; }; }) => setFilters((prev: any) => ({ ...prev, start_date: e.target.value }))}
          />
        </div>

        {/* Date Fin */}
        <div className="form-group">
          <label className="form-label">Date Fin</label>
          <input
            type="date"
            className="form-input"
            value={filters.end_date || ''}
            onChange={(e: { target: { value: any; }; }) => setFilters((prev: any) => ({ ...prev, end_date: e.target.value }))}
          />
        </div>
      </div>

      <div className="filters-actions">
        <button className="btn btn-ghost btn-sm" onClick={onResetFilters}>
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Réinitialiser</span>
        </button>
      </div>
    </div>
  );
};
