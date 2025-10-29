# Simulations Directory

This directory contains interactive simulations for VisualizeIT.

## Structure

```
simulations/
├── logicgateslab/          # Logic Gates Lab simulation
│   └── index.html         # Main simulation file
└── README.md              # This file
```

## Logic Gates Lab

The Logic Gates Lab is an interactive simulation for learning digital logic gates. It includes:

- **Interactive Gates**: AND, OR, NOT, XOR, NAND, NOR gates
- **Truth Table**: Real-time truth table updates
- **Circuit Builder**: Drag-and-drop circuit construction
- **Visual Feedback**: Color-coded inputs and outputs

### Features

- Click on gates to select them
- View truth tables for different gate types
- Build circuits by combining gates
- Toggle input values to see output changes
- Responsive design for all screen sizes

### Integration

The simulation is automatically loaded when users navigate to:
- **2nd Year IT Engineering** → **Digital Logic & Computer Organization** → **Logic Gates**

### Future Enhancements

- Drag-and-drop circuit building
- Wire connections between gates
- Save and load circuit designs
- More complex gate types (flip-flops, counters)
- Export circuit diagrams

## Adding New Simulations

To add a new simulation:

1. Create a new directory under `simulations/`
2. Add your simulation files (HTML, CSS, JS)
3. Update the simulation loading logic in `js/main.js`
4. Add the simulation to the appropriate subject topics

### Example Integration

```javascript
// In js/main.js, add to the simulation loading logic:
if (topicData.subjectId === 'your-subject' && topicData.id === 'your-topic') {
    simulationContainer.innerHTML = `
        <div class="simulation-container">
            <iframe src="simulations/your-simulation/index.html" 
                    class="w-full h-96 border-0 rounded-lg">
            </iframe>
        </div>
    `;
}
```

## Simulation Requirements

- Must be self-contained (HTML, CSS, JS in one directory)
- Should be responsive and mobile-friendly
- Must work in iframe context
- Should have a clear title and description
- Include instructions for users
