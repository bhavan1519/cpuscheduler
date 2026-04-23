import React from 'react';

const ResultsPanel = ({ metrics, avgWT, avgTAT }) => {
  if (!metrics || metrics.length === 0) {
    return (
      <div className="panel-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ marginBottom: '15px' }}>Results & Analysis</h3>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '20px' }}>
          Run a simulation to see results.
        </p>
      </div>
    );
  }

  return (
    <div className="panel-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ marginBottom: '15px' }}>Results & Analysis</h3>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Process ID</th>
              <th>Completion Time</th>
              <th>Turnaround Time</th>
              <th>Waiting Time</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((m, idx) => (
              <tr key={idx}>
                <td style={{ fontWeight: 'bold' }}>{m.id}</td>
                <td>{m.ct}</td>
                <td>{m.tat}</td>
                <td>{m.wt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stats-grid" style={{ marginTop: 'auto' }}>
        <div className="stat-box">
          <div className="title">Avg Waiting Time</div>
          <div className="value">{avgWT.toFixed(2)} ms</div>
        </div>
        <div className="stat-box">
          <div className="title">Avg Turnaround Time</div>
          <div className="value">{avgTAT.toFixed(2)} ms</div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPanel;
