import React, { useState } from 'react';
import ConfigurationPanel from './components/ConfigurationPanel';
import VisualizationPanel from './components/VisualizationPanel';
import ResultsPanel from './components/ResultsPanel';
import AlgorithmInfo from './components/AlgorithmInfo';
import ComparisonMode from './components/ComparisonMode';
import { runSimulation, runAllComparisons } from './utils/scheduler';
import './index.css';

function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [schedule, setSchedule] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [comparisonData, setComparisonData] = useState([]);
  const [avgWT, setAvgWT] = useState(0);
  const [avgTAT, setAvgTAT] = useState(0);
  
  const [currentAlgorithm, setCurrentAlgorithm] = useState('FCFS');
  const [currentProcesses, setCurrentProcesses] = useState([]);
  const [currentQuantum, setCurrentQuantum] = useState(2);
  const [currentPriorityType, setCurrentPriorityType] = useState('lower');
  
  const [activeTab, setActiveTab] = useState('simulation'); // 'simulation' or 'comparison'

  const handleRunSimulation = (processes, algorithm, quantum, priorityType) => {
    setIsRunning(false); // Reset animation state
    setSchedule([]);     // Fresh rebuild
    setMetrics([]);
    setComparisonData([]);
    
    // Tiny timeout to restart animation
    setTimeout(() => {
      try {
        const { schedule, metrics, avgTAT, avgWT } = runSimulation(processes, algorithm, quantum, priorityType);
        const compResults = runAllComparisons(processes, quantum, priorityType);
        
        setSchedule(schedule);
        setMetrics(metrics);
        setAvgTAT(avgTAT);
        setAvgWT(avgWT);
        setComparisonData(compResults);
        
        setCurrentAlgorithm(algorithm);
        setCurrentProcesses(processes);
        setCurrentQuantum(quantum);
        setCurrentPriorityType(priorityType);
        setIsRunning(true);
      } catch (err) {
        console.error("Simulation failed:", err);
      }
    }, 50);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSchedule([]);
    setMetrics([]);
    setComparisonData([]);
    setAvgWT(0);
    setAvgTAT(0);
    setCurrentAlgorithm('FCFS');
    setCurrentProcesses([]);
  };

  return (
    <div className="app-container">
      <ConfigurationPanel onRun={handleRunSimulation} onReset={handleReset} />
      
      <div className="right-panel">
        <div className="tabs">
          <button 
            className={`tab-btn ${activeTab === 'simulation' ? 'active' : ''}`}
            onClick={() => setActiveTab('simulation')}
          >
            Simulation
          </button>
          <button 
            className={`tab-btn ${activeTab === 'comparison' ? 'active' : ''}`}
            onClick={() => setActiveTab('comparison')}
          >
            Comparison Mode
          </button>
        </div>

        {activeTab === 'simulation' ? (
          <>
            <VisualizationPanel schedule={schedule} isRunning={isRunning} />
            <div className="bottom-info">
              <ResultsPanel metrics={metrics} avgWT={avgWT} avgTAT={avgTAT} />
              <AlgorithmInfo algorithm={currentAlgorithm} />
            </div>
          </>
        ) : (
          <ComparisonMode data={comparisonData} />
        )}
      </div>
    </div>
  );
}

export default App;
