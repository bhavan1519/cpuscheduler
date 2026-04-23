import React, { useEffect, useState } from 'react';

const getProcessColor = (pid) => {
  if (pid === 'Idle') return 'rgba(255, 255, 255, 0.1)';
  
  // Extract number from Process ID (e.g., "P1" -> 1)
  const numMatches = pid.match(/\d+/);
  const num = numMatches ? parseInt(numMatches[0], 10) : 0;

  // Use golden angle for wide color separation, modulo 360
  const goldenAngle = 137.508;
  const hue = (num * goldenAngle) % 360;

  // hsl format with robust saturation and lightness
  return `hsl(${hue}, 70%, 55%)`;
};

const VisualizationPanel = ({ schedule, isRunning }) => {
  const [animatedSchedule, setAnimatedSchedule] = useState([]);

  useEffect(() => {
    let timeouts = [];
    if (isRunning && schedule && schedule.length > 0) {
      setAnimatedSchedule([]);
      
      // Step by step animation
      schedule.forEach((block, index) => {
        const timeoutId = setTimeout(() => {
          setAnimatedSchedule(prev => [...prev, block]);
        }, index * 600); // 600ms delay per block
        timeouts.push(timeoutId);
      });
    } else if (!isRunning) {
      setAnimatedSchedule([]);
    }
    
    return () => timeouts.forEach(clearTimeout);
  }, [schedule, isRunning]);

  if (!schedule || schedule.length === 0) {
    return (
      <div className="panel-card" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Configure processes and run simulation...</p>
      </div>
    );
  }

  // Calculate total time to determine width percentages
  const totalTime = schedule.length > 0 ? schedule[schedule.length - 1].end : 0;

  return (
    <div className="panel-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ marginBottom: '10px' }}>Gantt Chart Visualization</h3>
      
      <div className="gantt-container">
        {animatedSchedule.map((block, idx) => {
          const widthPercent = totalTime > 0 ? ((block.end - block.start) / totalTime) * 100 : 0;
          const minWidth = block.id === 'Idle' ? 30 : 50; 
          
          return (
            <div 
              key={`${block.id}-${idx}`}
              className="gantt-block"
              style={{
                backgroundColor: getProcessColor(block.id),
                flex: Math.max(widthPercent, 0.1), // Use flex-grow for proportional sizing
                minWidth: `${minWidth}px`,
                animationDelay: '0.1s' 
              }}
            >
              <span style={{ 
                fontSize: block.id === 'Idle' ? '0.7rem' : '1rem', 
                fontWeight: block.id === 'Idle' ? 'normal' : 'bold',
                color: block.id === 'Idle' ? 'var(--text-muted)' : '#fff'
              }}>
                {block.id}
              </span>
              
              {/* Only show start time for the first block or if it's not contiguous */}
              {(idx === 0 || animatedSchedule[idx - 1].end !== block.start) && (
                <div className="time-marker-start">{block.start}</div>
              )}
              
              {/* Always show end time */}
              <div className="time-marker-end">{block.end}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VisualizationPanel;
