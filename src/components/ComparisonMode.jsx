import React, { useEffect, useState } from 'react';
import { runAllComparisons } from '../utils/scheduler';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ComparisonMode = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="panel-card comparison-mode">
        <h3 style={{ marginBottom: '15px' }}>Comparison Mode</h3>
        <p style={{ color: 'var(--text-muted)' }}>Provide processes and run simulation to see comparison.</p>
      </div>
    );
  }

  // Find the best in each category for highlighting
  const minWT = Math.min(...data.map(d => d.avgWT));
  const minTAT = Math.min(...data.map(d => d.avgTAT));

  const chartData = {
    labels: data.map(d => d.algorithm),
    datasets: [
      {
        label: 'Avg Waiting Time',
        data: data.map(d => d.avgWT),
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 1,
      },
      {
        label: 'Avg Turnaround Time',
        data: data.map(d => d.avgTAT),
        backgroundColor: 'rgba(16, 185, 129, 0.7)',
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 1,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#e2e8f0' }
      }
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8' },
        grid: { color: 'rgba(255,255,255,0.1)' }
      },
      y: {
        ticks: { color: '#94a3b8' },
        grid: { color: 'rgba(255,255,255,0.1)' }
      }
    }
  };

  return (
    <div className="panel-card comparison-mode" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h3 style={{ marginBottom: '15px' }}>Algorithm Comparison</h3>
      <div className="data-table-container" style={{ maxHeight: 'none', marginBottom: '0' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Algorithm</th>
              <th>Avg Waiting Time</th>
              <th>Avg Turnaround Time</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx}>
                <td style={{ fontWeight: 'bold' }}>{row.algorithm}</td>
                <td style={row.avgWT === minWT ? { color: 'var(--success-color)', fontWeight: 'bold' } : {}}>
                  {row.avgWT.toFixed(2)}
                  {row.avgWT === minWT && <span className="badge">Best</span>}
                </td>
                <td style={row.avgTAT === minTAT ? { color: 'var(--success-color)', fontWeight: 'bold' } : {}}>
                  {row.avgTAT.toFixed(2)}
                  {row.avgTAT === minTAT && <span className="badge">Best</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ height: '300px', width: '100%', marginTop: '20px' }}>
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
};

export default ComparisonMode;
