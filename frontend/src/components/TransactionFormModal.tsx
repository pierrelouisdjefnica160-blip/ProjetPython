import React, { useState, useEffect } from 'react';
import type { Categorie, Transaction, TransactionCreate } from '../types';
import { X } from 'lucide-react';

interface TransactionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TransactionCreate, id?: number) => Promise<void>;
  categories: Categorie[];
  initialData?: Transaction | null;
}

export const TransactionFormModal: React.FC<TransactionFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  categories,
  initialData,
}) => {
  const [montant, setMontant] = useState<string>('');
  const [type, setType] = useState<'revenu' | 'dépense'>('dépense');
  const [categorieId, setCategorieId] = useState<number | ''>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setMontant(initialData.montant.toString());
      setType(initialData.type as 'revenu' | 'dépense');
      setCategorieId(initialData.categorie_id);
      setDate(initialData.date);
      setNote(initialData.note || '');
    } else {
      setMontant('');
      setType('dépense');
      setCategorieId(categories.length > 0 ? categories[0].id : '');
      setDate(new Date().toISOString().split('T')[0]);
      setNote('');
    }
    setError(null);
  }, [initialData, isOpen, categories]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!montant || parseFloat(montant) <= 0) {
      setError('Veuillez saisir un montant positif valide.');
      return;
    }
    if (!categorieId) {
      setError('Veuillez sélectionner une catégorie.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await onSubmit(
        {
          montant: parseFloat(montant),
          type,
          categorie_id: Number(categorieId),
          date,
          note: note.trim() || undefined,
        },
        initialData ? initialData.id : undefined
      );
      onClose();
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de l’enregistrement.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <div className="modal-header">
          <div className="flex items-center gap-2">
            <h3 className="modal-title">
              {initialData ? 'Modifier la Transaction' : 'Ajouter une Transaction'}
            </h3>
            <span className="student-badge-pill pill-e2">Étudiant 2 (Saisie)</span>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="alert alert-error">{error}</div>}

          {/* Type Selector Tabs */}
          <div className="form-group">
            <label className="form-label">Type d'opération</label>
            <div className="type-toggle-grid">
              <button
                type="button"
                className={`type-toggle-btn toggle-depense ${type === 'dépense' ? 'active' : ''}`}
                onClick={() => setType('dépense')}
              >
                Dépense (Sortie)
              </button>
              <button
                type="button"
                className={`type-toggle-btn toggle-revenu ${type === 'revenu' ? 'active' : ''}`}
                onClick={() => setType('revenu')}
              >
                Revenu (Entrée)
              </button>
            </div>
          </div>

          {/* Montant */}
          <div className="form-group">
            <label className="form-label">Montant (€)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              className="form-input text-lg font-semibold"
              placeholder="0.00"
              value={montant}
              onChange={(e) => setMontant(e.target.value)}
            />
          </div>

          {/* Catégorie */}
          <div className="form-group">
            <label className="form-label">Catégorie</label>
            <select
              className="form-select"
              required
              value={categorieId}
              onChange={(e) => setCategorieId(Number(e.target.value))}
            >
              <option value="" disabled>
                Sélectionner une catégorie...
              </option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nom}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="form-group">
            <label className="form-label">Date</label>
            <input
              type="date"
              required
              className="form-input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Note / Libellé */}
          <div className="form-group">
            <label className="form-label">Note / Description (optionnel)</label>
            <input
              type="text"
              className="form-input"
              placeholder="Ex: Courses supermarché, Loyer, Bonus..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Annuler
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Enregistrement...' : initialData ? 'Mettre à jour' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
