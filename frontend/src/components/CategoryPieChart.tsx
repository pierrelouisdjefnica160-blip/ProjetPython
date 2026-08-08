import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import type { StatistiqueCategorie } from '../types';
import { getColorHex } from '../utils/colors';

interface CategoryPieChartProps {
  data: StatistiqueCategorie[];
}

export const CategoryPieChart: React.FC<CategoryPieChartProps> = ({ data }) => {
  // Filter out categories with 0 total expenses for clean pie chart display
  const chartData = data.filter((item) => item.total > 0);

  const totalExpenseSum = chartData.reduce((acc, curr) => acc + curr.total, 0);

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Répartition des Dépenses par Catégorie</h3>
          <p className="chart-subtitle">Ventilation des dépenses en pourcentage et montant</p>
        </div>
        <span className="student-badge-pill">Étudiant 3 (Camembert)</span>
      </div>

      <div className="chart-container" style={{ width: '100%', height: 320 }}>
        {chartData.length === 0 ? (
          <div className="empty-chart">Aucune dépense enregistrée à afficher</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="total"
                nameKey="categorie_nom"
              >
                {chartData.map((entry) => (
                  <Cell key={`cell-${entry.categorie_id}`} fill={getColorHex(entry.couleur)} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  color: '#f8fafc',
                }}
                formatter={(value: any) => [
                  `${Number(value).toFixed(2)} € (${
                    totalExpenseSum > 0 ? ((Number(value) / totalExpenseSum) * 100).toFixed(1) : 0
                  }%)`,
                  'Total Dépenses',
                ]}
              />
              <Legend
                layout="vertical"
                align="right"
                verticalAlign="middle"
                wrapperStyle={{ color: '#94a3b8', fontSize: '13px' }}
                formatter={(value: string) => <span style={{ color: '#cbd5e1' }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

