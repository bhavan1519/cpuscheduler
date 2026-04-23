import React from 'react';

const algoInfo = {
  'FCFS': {
    name: 'First Come First Serve (FCFS)',
    desc: 'Simplest scheduling algorithm that schedules processes according to their arrival times.',
    advantages: ['Simple to understand and implement', 'Fair allocation of CPU'],
    limitations: ['Convoy effect (short processes wait for long ones)', 'Non-preemptive, leading to poor response time']
  },
  'SJF': {
    name: 'Shortest Job First (Non-Preemptive)',
    desc: 'Schedules the process with the smallest execution (burst) time first.',
    advantages: ['Minimizes average waiting time', 'High throughput'],
    limitations: ['Requires knowing burst time in advance', 'Starvation of longer processes']
  },
  'SRTF': {
    name: 'Shortest Remaining Time First',
    desc: 'Preemptive version of SJF. Suspends current process if a new one arrives with shorter burst time.',
    advantages: ['Optimal average waiting time', 'Better response time than SJF'],
    limitations: ['Context switching overhead', 'Starvation of longer processes', 'Must know burst times in advance']
  },
  'RR': {
    name: 'Round Robin',
    desc: 'Preemptive algorithm where each process is assigned a fixed time quantum in a cyclic order.',
    advantages: ['Fair allocation (no starvation)', 'Excellent response time for interactive systems'],
    limitations: ['Performance depends heavily on time quantum size', 'High context switching overhead']
  },
  'Priority (NP)': {
    name: 'Priority Scheduling (Non-Preemptive)',
    desc: 'Schedules processes based on priority. We assume lower number = higher priority.',
    advantages: ['Important tasks are completed first', 'Flexible prioritization'],
    limitations: ['Starvation of low priority processes (mitigated by aging)', 'Not suitable for time-sharing']
  },
  'Priority (P)': {
    name: 'Priority Scheduling (Preemptive)',
    desc: 'Preempts running process if a higher priority process arrives.',
    advantages: ['Immediate response for high priority tasks'],
    limitations: ['High context switching overhead', 'Starvation of low priority tasks']
  }
};

const AlgorithmInfo = ({ algorithm }) => {
  const info = algoInfo[algorithm];

  if (!info) return null;

  return (
    <div className="panel-card" style={{ flex: 1 }}>
      <h3 style={{ marginBottom: '15px' }}>Algorithm Info</h3>
      <h4 style={{ color: 'var(--accent-color)', marginBottom: '10px' }}>{info.name}</h4>
      <p style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '15px', lineHeight: '1.4' }}>
        {info.desc}
      </p>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 1 }}>
          <strong style={{ fontSize: '0.8rem', color: 'var(--success-color)' }}>Advantages</strong>
          <ul className="info-list">
            {info.advantages.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
        <div style={{ flex: 1 }}>
          <strong style={{ fontSize: '0.8rem', color: 'var(--danger-color)' }}>Limitations</strong>
          <ul className="info-list" style={{ '--accent-color': 'var(--danger-color)' }}>
            {info.limitations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmInfo;
