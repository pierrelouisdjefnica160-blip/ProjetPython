import React from 'react';
import { KpiCards } from './KpiCards';
import { MonthlyChart } from './MonthlyChart';
import { CategoryPieChart } from './CategoryPieChart';
import type { StatistiqueMensuelle, StatistiqueCategorie, Transaction } from '../types';
import { ArrowRight, Calendar } from 'lucide-react';
import { getColorHex } from '../utils/colors';

interface DashboardViewProps {
  monthlyStats: StatistiqueMensuelle[];
  categoryStats: StatistiqueCategorie[];
  recentTransactions: Transaction[];
  onNavigateTransactions: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  monthlyStats,
  categoryStats,
  recentTransactions,
  onNavigateTransactions,
}) => {
  const totalRevenus = monthlyStats.reduce((acc, curr) => acc + curr.revenus, 0);
  const totalDepenses = monthlyStats.reduce((acc, curr) => acc + curr.depenses, 0);
  const soldeTotal = totalRevenus - totalDepenses;

  return (
    <div className="space-y-6">
      {/* KPI Section */}
      <KpiCards
        stats={monthlyStats}
        totalRevenus={totalRevenus}
        totalDepenses={totalDepenses}
        soldeTotal={soldeTotal}
      />

      {/* Charts Grid */}
      <div className="charts-grid">
        <MonthlyChart data={monthlyStats} />
        <CategoryPieChart data={categoryStats} />
      </div>

      {/* Recent Transactions Preview */}
      <div className="section-card">
        <div className="section-header">
          <div>
            <h3 className="section-title">Dernières Transactions</h3>
            <p className="section-subtitle">Aperçu rapide des plus récentes opérations de compte</p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={onNavigateTransactions}>
            <span>Voir toutes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Catégorie</th>
                <th>Note</th>
                <th className="text-right">Montant</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.slice(0, 5).map((t) => (
                <tr key={t.id}>
                  <td className="font-medium">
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
                      <span className="category-pill" style={{ backgroundColor: `${getColorHex(t.categorie.couleur)}25`, color: getColorHex(t.categorie.couleur), borderColor: `${getColorHex(t.categorie.couleur)}50` }}>
                        <span className="category-dot" style={{ backgroundColor: getColorHex(t.categorie.couleur) }} />
                        {t.categorie.nom}
                      </span>
                    ) : (
                      <span className="text-muted">Non classée</span>
                    )}
                  </td>

                  <td className="text-muted">{t.note || '—'}</td>
                  <td className={`text-right font-semibold ${t.type.toLowerCase() === 'revenu' ? 'text-income' : 'text-expense'}`}>
                    {t.type.toLowerCase() === 'revenu' ? '+' : '-'}{t.montant.toFixed(2)} €
                  </td>
                </tr>
              ))}
              {recentTransactions.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-6 text-muted">
                    Aucune transaction trouvée.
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
