# CPU Scheduling Simulator

## Description
A web-based simulator that demonstrates CPU scheduling algorithms used in Operating Systems. This application allows users to input custom process details and directly visualize execution patterns and theoretical scheduling performance using a dynamic Gantt chart and performance tables.

## Features
- **Algorithm Support**:
  - First Come First Serve (FCFS)
  - Shortest Job First (SJF) (Non-preemptive)
  - Shortest Remaining Time First (SRTF) (Preemptive)
  - Round Robin
  - Priority Scheduling (Preemptive & Non-preemptive)
- **Execution Visualization**: Animated Gantt chart that builds step-by-step applying distinct dynamic colors sequentially per process.
- **Deep Metrics Display**:
  - Completion Time (CT)
  - Turnaround Time (TAT)
  - Waiting Time (WT)
  - Average WT and Average TAT
- **Comparison Mode**: Evaluate the given dataset against all 6 algorithms simultaneously to easily benchmark throughput.

## Inputs
- **Process IDs**: Space-separated series (e.g. `P1 P2 P3`).
- **Arrival Times**: Space-separated values dictating when processes hit the RAM queue.
- **Burst Times**: Space-separated CPU operating time needed per process.
- **Priority**: Customizable values specifically required for Priority Scheduling logic.
- **Time Quantum**: Slice bound used exclusively for the Round Robin algorithm.

## Output
- **Gantt Chart Visualization**: A clear, scalable timeline displaying process execution lengths and specific context switches.
- **Data Table**: Individual statistical breakdown of CT, TAT, and WT per process.
- **Average Waiting Time**: Overarching aggregate metric calculation.
- **Average Turnaround Time**: Overarching aggregate metric calculation.

## Formulas Used
The core performance engine determines scheduling metrics according to the standard bounds:
- **TAT = CT - AT** 
- **WT = TAT - BT** 

## Special Features
- **Graceful Fallbacks**: Handles inputs effectively with or without Arrival Time arrays (defaults entirely to 0 if left blank).
- **Execution Toggles**: Deeply integrates logic parsing for both preemptive and non-preemptive OS behaviors.
- **Algorithmic Accuracy**: Employs chronological native queue-level mapping for Round Robin loop rotations.
- **Generative Styling**: Leverages dynamic golden-angle HSL color-mapping to ensure unique visual blocks for highly isolated process identification.

## Technologies Used
- HTML
- CSS
- JavaScript

## How to Run
1. Open the project in a web browser.
2. Enter the preferred process details (Arrival Time, Burst Time, Process IDs).
3. Select an algorithm from the centralized dropdown menu.
4. Click **"Run Simulation"**.

## Conclusion
This simulator actively bridges theoretical concepts with visual analysis, fundamentally helping users understand standard CPU scheduling behaviors and empowering researchers to practically compare algorithmic performance metrics.
