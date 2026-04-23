// utils/scheduler.js

const cloneProcesses = (processes) => JSON.parse(JSON.stringify(processes)).map(p => ({ ...p, rt: p.bt, complete: false }));

export const runSimulation = (processes, algorithm, quantum, priorityType = 'lower') => {
  let timer = 0;
  let schedule = []; // Elements: { id, start, end }
  let completed = 0;
  const n = processes.length;
  
  let procs = cloneProcesses(processes);
  let metrics = []; // Elements: { id, ct, tat, wt }

  // Sort by Arrival Time initially
  procs.sort((a, b) => a.at - b.at || parseInt(a.id.replace('P', '')) - parseInt(b.id.replace('P', '')));

  const addSchedule = (id, start, end, forceNew = false) => {
    if (!forceNew && schedule.length > 0 && schedule[schedule.length - 1].id === id) {
      schedule[schedule.length - 1].end = end;
    } else {
      schedule.push({ id, start, end });
    }
  };

  switch (algorithm) {
    case 'FCFS': {
      while (completed < n) {
        let available = procs.filter(p => p.at <= timer && !p.complete);
        if (available.length > 0) {
          let p = available[0]; // FCFS takes first arrived
          addSchedule(p.id, timer, timer + p.bt);
          timer += p.bt;
          p.complete = true;
          completed++;
          metrics.push({ id: p.id, ct: timer, tat: timer - p.at, wt: timer - p.at - p.bt });
        } else {
          // Idle
          let nextArrival = procs.filter(p => !p.complete).sort((a, b) => a.at - b.at)[0].at;
          addSchedule('Idle', timer, nextArrival);
          timer = nextArrival;
        }
      }
      break;
    }

    case 'SJF': {
      while (completed < n) {
        let available = procs.filter(p => p.at <= timer && !p.complete);
        if (available.length > 0) {
          available.sort((a, b) => a.bt - b.bt || a.at - b.at);
          let p = available[0];
          addSchedule(p.id, timer, timer + p.bt);
          timer += p.bt;
          p.complete = true;
          completed++;
          metrics.push({ id: p.id, ct: timer, tat: timer - p.at, wt: timer - p.at - p.bt });
        } else {
          let nextArrival = procs.filter(p => !p.complete).sort((a, b) => a.at - b.at)[0].at;
          addSchedule('Idle', timer, nextArrival);
          timer = nextArrival;
        }
      }
      break;
    }

    case 'SRTF': {
      while (completed < n) {
        let available = procs.filter(p => p.at <= timer && !p.complete);
        if (available.length > 0) {
          available.sort((a, b) => a.rt - b.rt || a.at - b.at);
          let p = available[0];
          addSchedule(p.id, timer, timer + 1);
          timer += 1;
          p.rt -= 1;
          if (p.rt === 0) {
            p.complete = true;
            completed++;
            metrics.push({ id: p.id, ct: timer, tat: timer - p.at, wt: timer - p.at - p.bt });
          }
        } else {
          let nextArrival = procs.filter(p => !p.complete).sort((a, b) => a.at - b.at)[0].at;
          // Avoid 1-step idle looping
          addSchedule('Idle', timer, nextArrival);
          timer = nextArrival;
        }
      }
      break;
    }

    case 'RR': {
      let queue = [];
      let lastTimer = -1;

      const checkArrivals = () => {
        let arrived = procs.filter(p => !p.complete && p.at <= timer && p.at > lastTimer);
        arrived.sort((a,b) => a.at - b.at || parseInt(a.id.replace('P', '')) - parseInt(b.id.replace('P', '')));
        arrived.forEach(p => queue.push(p));
        lastTimer = timer;
      };

      while (completed < n) {
        checkArrivals();
        
        if (queue.length === 0) {
          let nextArrival = procs.filter(p => !p.complete).sort((a, b) => a.at - b.at)[0].at;
          addSchedule('Idle', timer, nextArrival);
          timer = nextArrival;
          checkArrivals();
        }

        if (queue.length > 0) {
          let p = queue.shift();
          
          let execTime = Math.min(quantum, p.rt);
          addSchedule(p.id, timer, timer + execTime, true);
          timer += execTime;
          p.rt -= execTime;
          
          checkArrivals();
          
          if (p.rt > 0) {
            queue.push(p);
          } else {
            p.complete = true;
            completed++;
            metrics.push({ id: p.id, ct: timer, tat: timer - p.at, wt: timer - p.at - p.bt });
          }
        }
      }
      break;
    }

    case 'Priority (NP)': {
      while (completed < n) {
        let available = procs.filter(p => p.at <= timer && !p.complete);
        if (available.length > 0) {
          available.sort((a, b) => {
            if (a.priority === b.priority) return a.at - b.at;
            return priorityType === 'lower' ? a.priority - b.priority : b.priority - a.priority;
          });
          let p = available[0];
          addSchedule(p.id, timer, timer + p.bt);
          timer += p.bt;
          p.complete = true;
          completed++;
          metrics.push({ id: p.id, ct: timer, tat: timer - p.at, wt: timer - p.at - p.bt });
        } else {
          let nextArrival = procs.filter(p => !p.complete).sort((a, b) => a.at - b.at)[0].at;
          addSchedule('Idle', timer, nextArrival);
          timer = nextArrival;
        }
      }
      break;
    }

    case 'Priority (P)': {
      while (completed < n) {
        let available = procs.filter(p => p.at <= timer && !p.complete);
        if (available.length > 0) {
          available.sort((a, b) => {
            if (a.priority === b.priority) return a.at - b.at;
            return priorityType === 'lower' ? a.priority - b.priority : b.priority - a.priority;
          });
          let p = available[0];
          addSchedule(p.id, timer, timer + 1);
          timer += 1;
          p.rt -= 1;
          if (p.rt === 0) {
            p.complete = true;
            completed++;
            metrics.push({ id: p.id, ct: timer, tat: timer - p.at, wt: timer - p.at - p.bt });
          }
        } else {
          let nextArrival = procs.filter(p => !p.complete).sort((a, b) => a.at - b.at)[0].at;
          addSchedule('Idle', timer, nextArrival);
          timer = nextArrival;
        }
      }
      break;
    }
  }

  // Calculate Averages
  let avgTAT = 0;
  let avgWT = 0;
  if (metrics.length > 0) {
    avgTAT = metrics.reduce((acc, m) => acc + m.tat, 0) / n;
    avgWT = metrics.reduce((acc, m) => acc + m.wt, 0) / n;
  }

  metrics.sort((a, b) => parseInt(a.id.replace('P', '')) - parseInt(b.id.replace('P', '')));

  return { schedule, metrics, avgTAT, avgWT };
};

export const runAllComparisons = (processes, quantum, priorityType = 'lower') => {
  const algos = ['FCFS', 'SJF', 'SRTF', 'RR', 'Priority (NP)', 'Priority (P)'];
  const results = [];
  
  algos.forEach(algo => {
    try {
      const { avgTAT, avgWT } = runSimulation(processes, algo, quantum, priorityType);
      results.push({ algorithm: algo, avgTAT, avgWT });
    } catch (e) {
      console.error(e);
      results.push({ algorithm: algo, avgTAT: 0, avgWT: 0 });
    }
  });

  return results;
};
