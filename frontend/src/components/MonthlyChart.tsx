import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import type { StatistiqueMensuelle } from '../types';

interface MonthlyChartProps {
  data: StatistiqueMensuelle[];
}

export const MonthlyChart: React.FC<MonthlyChartProps> = ({ data }) => {
  // Format month names to readable french format (e.g. 2026-08 -> Août 2026)
  const formattedData = data.map((item) => {
    const [year, month] = item.mois.split('-');
    const dateObj = new Date(parseInt(year), parseInt(month) - 1, 1);
    const monthName = dateObj.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
    return {
      ...item,
      label: monthName.charAt(0).toUpperCase() + monthName.slice(1),
    };
  });

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Évolution Mensuelle (Revenus vs Dépenses)</h3>
          <p className="chart-subtitle">Analyse comparative des entrées et sorties de trésorerie par mois</p>
        </div>
        <span className="student-badge-pill">Étudiant 3 (Recharts)</span>
      </div>

      <div className="chart-container" style={{ width: '100%', height: 320 }}>
        {formattedData.length === 0 ? (
          <div className="empty-chart">Aucune donnée disponible pour le graphique</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={formattedData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
              <XAxis dataKey="label" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" tickFormatter={(val: number) => `${val}€`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  color: '#f8fafc',
                }}
                formatter={(value: any) => [`${Number(value).toFixed(2)} €`]}
              />
              <Legend wrapperStyle={{ color: '#94a3b8' }} />
              <Bar dataKey="revenus" name="Revenus" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="depenses" name="Dépenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
