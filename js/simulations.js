// Simulations page functionality

// Simulation data
const simulationsData = {
    '1': [
        {
            id: 'mathematics-1',
            name: 'Mathematics I',
            description: 'Calculus, Linear Algebra, Differential Equations',
            icon: '📐',
            color: 'blue',
            year: '1',
            branch: 'All',
            status: 'Coming Soon'
        },
        {
            id: 'physics',
            name: 'Physics',
            description: 'Mechanics, Thermodynamics, Waves',
            icon: '⚛️',
            color: 'red',
            year: '1',
            branch: 'All',
            status: 'Coming Soon'
        },
        {
            id: 'chemistry',
            name: 'Chemistry',
            description: 'Organic, Inorganic, Physical Chemistry',
            icon: '🧪',
            color: 'green',
            year: '1',
            branch: 'All',
            status: 'Coming Soon'
        },
        {
            id: 'programming',
            name: 'Programming Fundamentals',
            description: 'C Programming, Data Types, Control Structures',
            icon: '💻',
            color: 'purple',
            year: '1',
            branch: 'All',
            status: 'Coming Soon'
        }
    ],
    '2': [
        {
            id: 'data-structures',
            name: 'Data Structures',
            description: 'Arrays, Linked Lists, Trees, Graphs',
            icon: '📊',
            color: 'blue',
            year: '2',
            branch: 'Computer/IT/AIDS',
            status: 'Available'
        },
        {
            id: 'digital-logic',
            name: 'Digital Logic & Computer Organization',
            description: 'Logic Gates, CPU Architecture',
            icon: '🔧',
            color: 'green',
            year: '2',
            branch: 'Computer/IT/AIDS',
            status: 'Available',
            url: 'logicgateslab/index.html'
        },
        {
            id: 'discrete-math',
            name: 'Discrete Mathematics',
            description: 'Sets, Relations, Functions, Graphs',
            icon: '🔢',
            color: 'purple',
            year: '2',
            branch: 'Computer/IT/AIDS',
            status: 'Coming Soon'
        },
        {
            id: 'operating-systems',
            name: 'Operating Systems',
            description: 'Processes, Memory, File Systems',
            icon: '💻',
            color: 'orange',
            year: '2',
            branch: 'Computer/IT/AIDS',
            status: 'Coming Soon'
        },
        {
            id: 'database-management',
            name: 'Database Management Systems',
            description: 'SQL, Normalization, Transactions',
            icon: '🗄️',
            color: 'red',
            year: '2',
            branch: 'IT',
            status: 'Coming Soon'
        },
        {
            id: 'computer-graphics',
            name: 'Computer Graphics',
            description: '2D/3D Graphics, Rendering',
            icon: '🎨',
            color: 'pink',
            year: '2',
            branch: 'IT',
            status: 'Coming Soon'
        },
        {
            id: 'artificial-intelligence',
            name: 'Artificial Intelligence',
            description: 'Machine Learning, Neural Networks',
            icon: '🤖',
            color: 'indigo',
            year: '2',
            branch: 'IT/AIDS',
            status: 'Coming Soon'
        }
    ],
    '3': [
        {
            id: 'algorithms',
            name: 'Design and Analysis of Algorithms',
            description: 'Sorting, Searching, Dynamic Programming',
            icon: '⚡',
            color: 'yellow',
            year: '3',
            branch: 'Computer/IT/AIDS',
            status: 'Coming Soon'
        },
        {
            id: 'computer-networks',
            name: 'Computer Networks',
            description: 'OSI Model, TCP/IP, Network Security',
            icon: '🌐',
            color: 'cyan',
            year: '3',
            branch: 'Computer/IT/AIDS',
            status: 'Coming Soon'
        },
        {
            id: 'software-engineering',
            name: 'Software Engineering',
            description: 'SDLC, UML, Testing, Project Management',
            icon: '🛠️',
            color: 'emerald',
            year: '3',
            branch: 'Computer/IT/AIDS',
            status: 'Coming Soon'
        },
        {
            id: 'web-technologies',
            name: 'Web Technologies',
            description: 'HTML, CSS, JavaScript, PHP, ASP.NET',
            icon: '🌍',
            color: 'teal',
            year: '3',
            branch: 'IT',
            status: 'Coming Soon'
        },
        {
            id: 'machine-learning',
            name: 'Machine Learning',
            description: 'Supervised, Unsupervised, Deep Learning',
            icon: '🧠',
            color: 'violet',
            year: '3',
            branch: 'AIDS',
            status: 'Coming Soon'
        }
    ],
    '4': [
        {
            id: 'compiler-design',
            name: 'Compiler Design',
            description: 'Lexical Analysis, Parsing, Code Generation',
            icon: '⚙️',
            color: 'zinc',
            year: '4',
            branch: 'Computer',
            status: 'Coming Soon'
        },
        {
            id: 'distributed-systems',
            name: 'Distributed Systems',
            description: 'Distributed Algorithms, Consistency, Fault Tolerance',
            icon: '🔄',
            color: 'neutral',
            year: '4',
            branch: 'Computer',
            status: 'Coming Soon'
        },
        {
            id: 'information-security',
            name: 'Information Security',
            description: 'Cryptography, Network Security, Ethical Hacking',
            icon: '🔒',
            color: 'rose',
            year: '4',
            branch: 'IT',
            status: 'Coming Soon'
        },
        {
            id: 'cloud-computing',
            name: 'Cloud Computing',
            description: 'AWS, Azure, Virtualization, Containerization',
            icon: '☁️',
            color: 'sky',
            year: '4',
            branch: 'IT',
            status: 'Coming Soon'
        },
        {
            id: 'big-data',
            name: 'Big Data Analytics',
            description: 'Hadoop, Spark, Data Mining, Visualization',
            icon: '📈',
            color: 'amber',
            year: '4',
            branch: 'IT',
            status: 'Coming Soon'
        },
        {
            id: 'deep-learning',
            name: 'Deep Learning',
            description: 'Neural Networks, CNN, RNN, GAN',
            icon: '🧬',
            color: 'fuchsia',
            year: '4',
            branch: 'AIDS',
            status: 'Coming Soon'
        },
        {
            id: 'natural-language-processing',
            name: 'Natural Language Processing',
            description: 'Text Processing, Sentiment Analysis, Chatbots',
            icon: '💬',
            color: 'lime',
            year: '4',
            branch: 'AIDS',
            status: 'Coming Soon'
        },
        {
            id: 'computer-vision',
            name: 'Computer Vision',
            description: 'Image Processing, Object Detection, Recognition',
            icon: '👁️',
            color: 'slate',
            year: '4',
            branch: 'AIDS',
            status: 'Coming Soon'
        }
    ]
};

let currentFilter = 'all';

// Load simulations based on filter
function loadSimulations(filter = 'all') {
    const grid = document.getElementById('simulationsGrid');
    if (!grid) return;
    
    currentFilter = filter;
    updateFilterButtons();
    
    let simulations = [];
    
    if (filter === 'all') {
        // Show all simulations
        Object.values(simulationsData).forEach(yearSims => {
            simulations = simulations.concat(yearSims);
        });
    } else {
        // Show simulations for specific year
        simulations = simulationsData[filter] || [];
    }
    
    grid.innerHTML = simulations.map(sim => `
        <div class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
            <div class="flex items-start justify-between mb-4">
                <div class="text-4xl">${sim.icon}</div>
                <span class="px-3 py-1 rounded-full text-xs font-medium ${
                    sim.status === 'Available' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                }">
                    ${sim.status}
                </span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">${sim.name}</h3>
            <p class="text-gray-600 text-sm mb-4">${sim.description}</p>
            <div class="flex items-center justify-between">
                <div class="text-sm text-gray-500">
                    <span class="font-medium">Year ${sim.year}</span> • ${sim.branch}
                </div>
                ${sim.status === 'Available' && sim.url 
                    ? `<a href="${sim.url}" class="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                        Launch Simulation
                    </a>`
                    : sim.status === 'Available'
                    ? `<button onclick="navigateToSubject('${sim.id}')" class="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                        Launch Simulation
                    </button>`
                    : `<button disabled class="bg-gray-300 text-gray-500 px-4 py-2 rounded-md text-sm font-medium cursor-not-allowed">
                        Coming Soon
                    </button>`
                }
            </div>
        </div>
    `).join('');
}

// Filter by year
function filterByYear(year) {
    loadSimulations(year);
}

// Update filter button states
function updateFilterButtons() {
    const buttons = document.querySelectorAll('.year-filter');
    buttons.forEach(btn => {
        if (btn.dataset.year === currentFilter) {
            btn.classList.add('bg-blue-600', 'text-white');
            btn.classList.remove('text-gray-700', 'hover:bg-gray-50');
        } else {
            btn.classList.remove('bg-blue-600', 'text-white');
            btn.classList.add('text-gray-700', 'hover:bg-gray-50');
        }
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Check for year parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const year = urlParams.get('year');
    
    if (year && simulationsData[year]) {
        loadSimulations(year);
    } else {
        loadSimulations('all');
    }
});
