import React, { useState } from 'react';
import type { Categorie, CategorieCreate } from '../types';
import { Tag, Plus, Edit2, Trash2, Check, X, Palette } from 'lucide-react';
import { NAMED_COLORS, getColorHex, getColorName } from '../utils/colors';

interface CategoryManagerProps {
  categories: Categorie[];
  onCreateCategory: (cat: CategorieCreate) => Promise<void>;
  onUpdateCategory: (id: number, cat: Partial<CategorieCreate>) => Promise<void>;
  onDeleteCategory: (id: number) => Promise<void>;
}

export const CategoryManager: React.FC<CategoryManagerProps> = ({
  categories,
  onCreateCategory,
  onUpdateCategory,
  onDeleteCategory,
}) => {
  const [nom, setNom] = useState<string>('');
  const [couleur, setCouleur] = useState<string>('Bleu');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editNom, setEditNom] = useState<string>('');
  const [editCouleur, setEditCouleur] = useState<string>('Bleu');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim()) {
      setError('Veuillez renseigner un nom de catégorie.');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await onCreateCategory({ nom: nom.trim(), couleur });
      setNom('');
      setCouleur('Bleu');
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la création de la catégorie.');
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (cat: Categorie) => {
    setEditingId(cat.id);
    setEditNom(cat.nom);
    setEditCouleur(getColorName(cat.couleur));
  };

  const handleSaveEdit = async (id: number) => {
    if (!editNom.trim()) return;
    try {
      setLoading(true);
      setError(null);
      await onUpdateCategory(id, { nom: editNom.trim(), couleur: editCouleur });
      setEditingId(null);
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la modification.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette catégorie supprimera également toutes les transactions associées. Continuer ?')) {
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await onDeleteCategory(id);
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la suppression.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Administration des Catégories</h2>
            <span className="student-badge-pill pill-e2">Étudiant 2 (Gestion Catégories)</span>
          </div>
          <p className="text-muted text-sm">
            Créez et personnalisez les thématiques de classement de vos revenus et dépenses en choisissant le nom de la couleur.
          </p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Formulaire de création */}
        <div className="section-card md:col-span-1">
          <h3 className="section-title mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-primary" />
            Nouvelle Catégorie
          </h3>

          <form onSubmit={handleCreate} className="space-y-4">
            <div className="form-group">
              <label className="form-label">Nom de la catégorie</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="Ex: Restauration, Énergie..."
                value={nom}
                onChange={(e) => setNom(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-primary" />
                Nom de la couleur
              </label>

              <select
                className="form-input"
                value={couleur}
                onChange={(e) => setCouleur(e.target.value)}
              >
                {NAMED_COLORS.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>

              <div className="flex flex-wrap gap-2 mt-3">
                {NAMED_COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    className={`btn btn-xs flex items-center gap-1.5 ${
                      couleur.toLowerCase() === c.name.toLowerCase()
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }`}
                    onClick={() => setCouleur(c.name)}
                    style={{ fontSize: '12px', padding: '4px 8px' }}
                  >
                    <span
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              <Plus className="w-4 h-4" />
              <span>Créer la catégorie</span>
            </button>
          </form>
        </div>

        {/* Liste des catégories existantes */}
        <div className="section-card md:col-span-2">
          <h3 className="section-title mb-4 flex items-center gap-2">
            <Tag className="w-4 h-4 text-primary" />
            Catégories Enregistrées ({categories.length})
          </h3>

          <div className="space-y-3">
            {categories.map((cat) => (
              <div key={cat.id} className="category-item-card">
                {editingId === cat.id ? (
                  <div className="flex items-center gap-3 w-full">
                    <select
                      className="form-input"
                      style={{ width: '140px' }}
                      value={editCouleur}
                      onChange={(e) => setEditCouleur(e.target.value)}
                    >
                      {NAMED_COLORS.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      className="form-input flex-1"
                      value={editNom}
                      onChange={(e) => setEditNom(e.target.value)}
                    />
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleSaveEdit(cat.id)}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setEditingId(null)}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <span
                        className="category-color-swatch"
                        style={{ backgroundColor: getColorHex(cat.couleur) }}
                      />
                      <span className="font-semibold">{cat.nom}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-medium">
                        Couleur: {getColorName(cat.couleur)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        className="action-btn edit-btn"
                        onClick={() => startEdit(cat)}
                        title="Modifier"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(cat.id)}
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
            {categories.length === 0 && (
              <p className="text-center py-6 text-muted">Aucune catégorie enregistrée.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

