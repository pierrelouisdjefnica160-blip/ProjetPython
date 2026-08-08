import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import type { StatistiqueMensuelle } from '../types';

interface KpiCardsProps {
  stats: StatistiqueMensuelle[];
  totalRevenus: number;
  totalDepenses: number;
  soldeTotal: number;
}

export const KpiCards: React.FC<KpiCardsProps> = ({
  totalRevenus,
  totalDepenses,
  soldeTotal,
}) => {
  return (
    <div className="kpi-grid">
      {/* Solde Total */}
      <div className={`kpi-card ${soldeTotal >= 0 ? 'card-balance-positive' : 'card-balance-negative'}`}>
        <div className="kpi-header">
          <span className="kpi-title">Solde Total</span>
          <div className="kpi-icon-wrapper icon-balance">
            <Wallet className="w-5 h-5" />
          </div>
        </div>
        <div className="kpi-value">
          {soldeTotal >= 0 ? '+' : ''}{soldeTotal.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
        </div>
        <div className="kpi-footer">
          <span className="badge-tag">Calculé en temps réel</span>
        </div>
      </div>

      {/* Total Revenus */}
      <div className="kpi-card card-income">
        <div className="kpi-header">
          <span className="kpi-title">Total Revenus</span>
          <div className="kpi-icon-wrapper icon-income">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
        <div className="kpi-value text-income">
          +{totalRevenus.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
        </div>
        <div className="kpi-footer">
          <span className="text-muted">Cumul des entrées</span>
        </div>
      </div>

      {/* Total Dépenses */}
      <div className="kpi-card card-expense">
        <div className="kpi-header">
          <span className="kpi-title">Total Dépenses</span>
          <div className="kpi-icon-wrapper icon-expense">
            <TrendingDown className="w-5 h-5" />
          </div>
        </div>
        <div className="kpi-value text-expense">
          -{totalDepenses.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
        </div>
        <div className="kpi-footer">
          <span className="text-muted">Cumul des sorties</span>
        </div>
      </div>
    </div>
  );
};
