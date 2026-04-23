import React, { useState } from 'react';

const ConfigurationPanel = ({ onRun, onReset }) => {
  const [algorithm, setAlgorithm] = useState('FCFS');
  
  // Empty state for space-separated inputs
  const [numProcesses, setNumProcesses] = useState('');
  const [processIds, setProcessIds] = useState('');
  const [arrivalTimes, setArrivalTimes] = useState('');
  const [burstTimes, setBurstTimes] = useState('');
  const [priorities, setPriorities] = useState('');
  const [quantum, setQuantum] = useState('');
  const [priorityType, setPriorityType] = useState('lower');

  const parseInput = (str) => {
    return str.trim().split(/\s+/).filter(Boolean);
  };

  const handleRun = () => {
    // 1. Parse number of processes
    const n = parseInt(numProcesses);
    if (isNaN(n) || n <= 0) {
      alert("Number of Processes must be a valid positive number.");
      return;
    }

    // 2. Split arrays by spaces (ignoring multiple spaces)
    const idsParse = parseInput(processIds);
    let atParse = parseInput(arrivalTimes);
    const btParse = parseInput(burstTimes);
    const priParse = parseInput(priorities);

    // 3. Length Validation
    if (idsParse.length !== n) {
      alert(`Process IDs mismatch! Expected ${n} items, got ${idsParse.length}.`);
      return;
    }
    
    if (atParse.length === 0) {
      alert("Arrival Time not provided → assuming all processes arrive at time 0");
      atParse = Array(n).fill('0');
    } else if (atParse.length !== n) {
      alert(`Arrival Times mismatch! Expected ${n} items, got ${atParse.length}.`);
      return;
    }
    if (btParse.length !== n) {
      alert(`Burst Times mismatch! Expected ${n} items, got ${btParse.length}.`);
      return;
    }

    const needsPriority = algorithm.includes('Priority');
    if (needsPriority && priParse.length !== n) {
      alert(`Priorities mismatch! Expected ${n} items, got ${priParse.length}.`);
      return;
    }

    const needsQuantum = algorithm === 'RR';
    const qValue = parseInt(quantum);
    if (needsQuantum && (isNaN(qValue) || qValue <= 0)) {
       alert("Time Quantum must be a valid number greater than 0.");
       return;
    }

    // 4. Content Validation & Build Processes
    const parsedProcesses = [];
    for (let i = 0; i < n; i++) {
       const id = idsParse[i];
       const at = parseInt(atParse[i]);
       const bt = parseInt(btParse[i]);

       if (!id) {
         alert(`Process ID at index ${i + 1} is empty.`);
         return;
       }
       if (isNaN(at) || at < 0) {
         alert(`Process ${id} has an invalid Arrival Time. Must be non-negative.`);
         return;
       }
       if (isNaN(bt) || bt <= 0) {
         alert(`Process ${id} has an invalid Burst Time. Must be greater than 0.`);
         return;
       }

       let priority = 1;
       if (needsPriority) {
          priority = parseInt(priParse[i]);
          if (isNaN(priority)) {
            alert(`Process ${id} has an invalid Priority. Must be a number.`);
            return;
          }
       }

       parsedProcesses.push({
         id: id,
         at: at,
         bt: bt,
         priority: priority
       });
    }

    // If valid, pass to App
    onRun(parsedProcesses, algorithm, needsQuantum ? qValue : 2, priorityType);
  };

  const handleReset = () => {
    setAlgorithm('FCFS');
    setNumProcesses('');
    setProcessIds('');
    setArrivalTimes('');
    setBurstTimes('');
    setPriorities('');
    setQuantum('');
    setPriorityType('lower');
    onReset();
  };

  const needsPriority = algorithm.includes('Priority');
  const needsQuantum = algorithm === 'RR';

  const hintStyle = {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    marginTop: '4px',
    display: 'block'
  };

  return (
    <div className="panel-card left-panel" style={{ overflowY: 'auto' }}>
      <h2 style={{ 
        marginBottom: '20px', 
        fontWeight: 'bold', 
        fontSize: '1.4rem', 
        textAlign: 'center', 
        color: '#ffffff',
        letterSpacing: '0.02em',
        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
      }}>
        CPU Scheduling Simulator
      </h2>
      
      <div className="form-group">
        <label>Algorithm Selection</label>
        <select value={algorithm} onChange={e => setAlgorithm(e.target.value)}>
          <option value="FCFS">First Come First Serve (FCFS)</option>
          <option value="SJF">Shortest Job First (SJF)</option>
          <option value="SRTF">Shortest Remaining Time First (SRTF)</option>
          <option value="RR">Round Robin</option>
          <option value="Priority (NP)">Priority (Non-Preemptive)</option>
          <option value="Priority (P)">Priority (Preemptive)</option>
        </select>
      </div>

      <div className="form-group">
        <label>Number of Processes</label>
        <input 
          type="number" 
          min="1"
          placeholder="e.g. 4"
          value={numProcesses} 
          onChange={e => setNumProcesses(e.target.value)} 
        />
      </div>

      <div className="form-group">
        <label>Process IDs</label>
        <input 
          type="text" 
          placeholder="e.g. P1 P2 P3 P4"
          value={processIds} 
          onChange={e => setProcessIds(e.target.value)} 
        />
        <span style={hintStyle}>Enter values separated by spaces</span>
      </div>

      <div className="form-group">
        <label>Arrival Times</label>
        <input 
          type="text" 
          placeholder="e.g. 0 1 2 4"
          value={arrivalTimes} 
          onChange={e => setArrivalTimes(e.target.value)} 
        />
        <span style={hintStyle}>Enter values separated by spaces</span>
      </div>

      <div className="form-group">
        <label>Burst Times</label>
        <input 
          type="text" 
          placeholder="e.g. 5 3 8 2"
          value={burstTimes} 
          onChange={e => setBurstTimes(e.target.value)} 
        />
        <span style={hintStyle}>Enter values separated by spaces</span>
      </div>

      {needsPriority && (
        <>
          <div className="form-group" style={{ marginBottom: '10px' }}>
            <label>Priority Type</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '5px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', margin: 0, color: 'var(--text-main)' }}>
                <input 
                  type="radio" 
                  name="priorityType" 
                  value="lower" 
                  checked={priorityType === 'lower'} 
                  onChange={e => setPriorityType(e.target.value)} 
                  style={{ width: 'auto' }}
                />
                Lower number = Higher Priority
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', margin: 0, color: 'var(--text-main)' }}>
                <input 
                  type="radio" 
                  name="priorityType" 
                  value="higher" 
                  checked={priorityType === 'higher'} 
                  onChange={e => setPriorityType(e.target.value)} 
                  style={{ width: 'auto' }}
                />
                Higher number = Higher Priority
              </label>
            </div>
          </div>
          <div className="form-group">
            <label>Priority Values</label>
            <input 
              type="text" 
              placeholder="e.g. 2 1 3 4"
              value={priorities} 
              onChange={e => setPriorities(e.target.value)} 
            />
            <span style={hintStyle}>Enter priority values for each process (space-separated)</span>
          </div>
        </>
      )}

      {needsQuantum && (
        <div className="form-group">
          <label>Time Quantum</label>
          <input 
            type="number" 
            min="1" 
            placeholder="e.g. 2"
            value={quantum} 
            onChange={e => setQuantum(e.target.value)} 
          />
        </div>
      )}

      <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button onClick={handleRun}>Run Simulation</button>
        <button className="btn-secondary" onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};

export default ConfigurationPanel;
