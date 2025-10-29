// Main navigation and routing logic

// Year and Branch data structure
const yearBranchData = {
    '1': {
        'computer': {
            name: '1st Year Computer Engineering',
            icon: '💻',
            color: 'blue',
            subjects: [
                { id: 'mathematics-1', name: 'Mathematics I', description: 'Calculus, Linear Algebra, Differential Equations' },
                { id: 'physics', name: 'Physics', description: 'Mechanics, Thermodynamics, Waves' },
                { id: 'chemistry', name: 'Chemistry', description: 'Organic, Inorganic, Physical Chemistry' },
                { id: 'programming', name: 'Programming Fundamentals', description: 'C Programming, Data Types, Control Structures' }
            ]
        },
        'it': {
            name: '1st Year IT Engineering',
            icon: '🔧',
            color: 'green',
            subjects: [
                { id: 'mathematics-1', name: 'Mathematics I', description: 'Calculus, Linear Algebra, Differential Equations' },
                { id: 'physics', name: 'Physics', description: 'Mechanics, Thermodynamics, Waves' },
                { id: 'chemistry', name: 'Chemistry', description: 'Organic, Inorganic, Physical Chemistry' },
                { id: 'programming', name: 'Programming Fundamentals', description: 'C Programming, Data Types, Control Structures' }
            ]
        },
        'aids': {
            name: '1st Year AIDS Engineering',
            icon: '🤖',
            color: 'purple',
            subjects: [
                { id: 'mathematics-1', name: 'Mathematics I', description: 'Calculus, Linear Algebra, Differential Equations' },
                { id: 'physics', name: 'Physics', description: 'Mechanics, Thermodynamics, Waves' },
                { id: 'chemistry', name: 'Chemistry', description: 'Organic, Inorganic, Physical Chemistry' },
                { id: 'programming', name: 'Programming Fundamentals', description: 'C Programming, Data Types, Control Structures' }
            ]
        }
    },
    '2': {
        'computer': {
            name: '2nd Year Computer Engineering',
            icon: '💻',
            color: 'blue',
            subjects: [
                { id: 'data-structures', name: 'Data Structures', description: 'Arrays, Linked Lists, Trees, Graphs' },
                { id: 'digital-logic', name: 'Digital Logic & Computer Organization', description: 'Logic Gates, CPU Architecture' },
                { id: 'discrete-math', name: 'Discrete Mathematics', description: 'Sets, Relations, Functions, Graphs' },
                { id: 'operating-systems', name: 'Operating Systems', description: 'Processes, Memory, File Systems' }
            ]
        },
        'it': {
            name: '2nd Year IT Engineering',
            icon: '🔧',
            color: 'green',
            subjects: [
                { id: 'data-structures', name: 'Data Structures', description: 'Arrays, Linked Lists, Trees, Graphs' },
                { id: 'digital-logic', name: 'Digital Logic & Computer Organization', description: 'Logic Gates, CPU Architecture' },
                { id: 'discrete-math', name: 'Discrete Mathematics', description: 'Sets, Relations, Functions, Graphs' },
                { id: 'operating-systems', name: 'Operating Systems', description: 'Processes, Memory, File Systems' },
                { id: 'database-management', name: 'Database Management Systems', description: 'SQL, Normalization, Transactions' },
                { id: 'computer-graphics', name: 'Computer Graphics', description: '2D/3D Graphics, Rendering' },
                { id: 'artificial-intelligence', name: 'Artificial Intelligence', description: 'Machine Learning, Neural Networks' }
            ]
        },
        'aids': {
            name: '2nd Year AIDS Engineering',
            icon: '🤖',
            color: 'purple',
            subjects: [
                { id: 'data-structures', name: 'Data Structures', description: 'Arrays, Linked Lists, Trees, Graphs' },
                { id: 'digital-logic', name: 'Digital Logic & Computer Organization', description: 'Logic Gates, CPU Architecture' },
                { id: 'discrete-math', name: 'Discrete Mathematics', description: 'Sets, Relations, Functions, Graphs' },
                { id: 'operating-systems', name: 'Operating Systems', description: 'Processes, Memory, File Systems' }
            ]
        }
    },
    '3': {
        'computer': {
            name: '3rd Year Computer Engineering',
            icon: '💻',
            color: 'blue',
            subjects: [
                { id: 'algorithms', name: 'Design and Analysis of Algorithms', description: 'Sorting, Searching, Dynamic Programming' },
                { id: 'computer-networks', name: 'Computer Networks', description: 'OSI Model, TCP/IP, Network Security' },
                { id: 'software-engineering', name: 'Software Engineering', description: 'SDLC, UML, Testing, Project Management' },
                { id: 'microprocessors', name: 'Microprocessors and Microcontrollers', description: '8086, ARM, Embedded Systems' }
            ]
        },
        'it': {
            name: '3rd Year IT Engineering',
            icon: '🔧',
            color: 'green',
            subjects: [
                { id: 'algorithms', name: 'Design and Analysis of Algorithms', description: 'Sorting, Searching, Dynamic Programming' },
                { id: 'computer-networks', name: 'Computer Networks', description: 'OSI Model, TCP/IP, Network Security' },
                { id: 'software-engineering', name: 'Software Engineering', description: 'SDLC, UML, Testing, Project Management' },
                { id: 'web-technologies', name: 'Web Technologies', description: 'HTML, CSS, JavaScript, PHP, ASP.NET' }
            ]
        },
        'aids': {
            name: '3rd Year AIDS Engineering',
            icon: '🤖',
            color: 'purple',
            subjects: [
                { id: 'algorithms', name: 'Design and Analysis of Algorithms', description: 'Sorting, Searching, Dynamic Programming' },
                { id: 'computer-networks', name: 'Computer Networks', description: 'OSI Model, TCP/IP, Network Security' },
                { id: 'software-engineering', name: 'Software Engineering', description: 'SDLC, UML, Testing, Project Management' },
                { id: 'machine-learning', name: 'Machine Learning', description: 'Supervised, Unsupervised, Deep Learning' }
            ]
        }
    },
    '4': {
        'computer': {
            name: '4th Year Computer Engineering',
            icon: '💻',
            color: 'blue',
            subjects: [
                { id: 'compiler-design', name: 'Compiler Design', description: 'Lexical Analysis, Parsing, Code Generation' },
                { id: 'distributed-systems', name: 'Distributed Systems', description: 'Distributed Algorithms, Consistency, Fault Tolerance' },
                { id: 'computer-vision', name: 'Computer Vision', description: 'Image Processing, Pattern Recognition' },
                { id: 'project-management', name: 'Project Management', description: 'Planning, Execution, Risk Management' }
            ]
        },
        'it': {
            name: '4th Year IT Engineering',
            icon: '🔧',
            color: 'green',
            subjects: [
                { id: 'information-security', name: 'Information Security', description: 'Cryptography, Network Security, Ethical Hacking' },
                { id: 'cloud-computing', name: 'Cloud Computing', description: 'AWS, Azure, Virtualization, Containerization' },
                { id: 'big-data', name: 'Big Data Analytics', description: 'Hadoop, Spark, Data Mining, Visualization' },
                { id: 'project-management', name: 'Project Management', description: 'Planning, Execution, Risk Management' }
            ]
        },
        'aids': {
            name: '4th Year AIDS Engineering',
            icon: '🤖',
            color: 'purple',
            subjects: [
                { id: 'deep-learning', name: 'Deep Learning', description: 'Neural Networks, CNN, RNN, GAN' },
                { id: 'natural-language-processing', name: 'Natural Language Processing', description: 'Text Processing, Sentiment Analysis, Chatbots' },
                { id: 'computer-vision', name: 'Computer Vision', description: 'Image Processing, Object Detection, Recognition' },
                { id: 'project-management', name: 'Project Management', description: 'Planning, Execution, Risk Management' }
            ]
        }
    }
};

// Legacy subject data structure (for backward compatibility)
const subjects = {
    'data-structures': {
        name: 'Data Structures',
        icon: '📊',
        color: 'blue',
        topics: [
            { id: 'arrays', name: 'Arrays and Strings', description: 'Learn about array operations and string manipulation' },
            { id: 'linked-lists', name: 'Linked Lists', description: 'Understand single and doubly linked list implementations' },
            { id: 'stacks-queues', name: 'Stacks and Queues', description: 'Explore LIFO and FIFO data structures' },
            { id: 'trees', name: 'Trees', description: 'Binary trees, BST, AVL trees, and tree traversals' },
            { id: 'graphs', name: 'Graphs', description: 'Graph representation and algorithms (BFS, DFS, shortest path)' },
            { id: 'hashing', name: 'Hashing', description: 'Hash tables, collision resolution, and hash functions' }
        ]
    },
    'digital-logic': {
        name: 'Digital Logic & Computer Organization',
        icon: '🔧',
        color: 'green',
        topics: [
            { id: 'logic-gates', name: 'Logic Gates', description: 'AND, OR, NOT, NAND, NOR, XOR gates and truth tables' },
            { id: 'boolean-algebra', name: 'Boolean Algebra', description: 'Boolean expressions, laws, and simplification' },
            { id: 'combinational-circuits', name: 'Combinational Circuits', description: 'Decoders, encoders, multiplexers, and adders' },
            { id: 'sequential-circuits', name: 'Sequential Circuits', description: 'Flip-flops, registers, and counters' },
            { id: 'cpu-architecture', name: 'CPU Architecture', description: 'Processor design, instruction set, and pipelining' },
            { id: 'memory-systems', name: 'Memory Systems', description: 'Cache memory, virtual memory, and memory hierarchy' }
        ]
    },
    'discrete-math': {
        name: 'Discrete Mathematics',
        icon: '🔢',
        color: 'purple',
        topics: [
            { id: 'sets-relations', name: 'Sets and Relations', description: 'Set theory, relations, and functions' },
            { id: 'combinatorics', name: 'Combinatorics', description: 'Permutations, combinations, and counting principles' },
            { id: 'graph-theory', name: 'Graph Theory', description: 'Graph properties, paths, cycles, and connectivity' },
            { id: 'logic-propositional', name: 'Propositional Logic', description: 'Logical connectives, truth tables, and inference' },
            { id: 'number-theory', name: 'Number Theory', description: 'Prime numbers, modular arithmetic, and algorithms' },
            { id: 'recurrence-relations', name: 'Recurrence Relations', description: 'Solving recurrence relations and generating functions' }
        ]
    },
    'operating-systems': {
        name: 'Operating Systems',
        icon: '💻',
        color: 'orange',
        topics: [
            { id: 'process-management', name: 'Process Management', description: 'Processes, threads, scheduling algorithms' },
            { id: 'memory-management', name: 'Memory Management', description: 'Virtual memory, paging, and segmentation' },
            { id: 'file-systems', name: 'File Systems', description: 'File organization, directories, and file operations' },
            { id: 'deadlocks', name: 'Deadlocks', description: 'Deadlock detection, prevention, and avoidance' },
            { id: 'synchronization', name: 'Synchronization', description: 'Critical sections, semaphores, and monitors' },
            { id: 'i-o-systems', name: 'I/O Systems', description: 'I/O hardware, device drivers, and disk scheduling' }
        ]
    },
    'database-management': {
        name: 'Database Management Systems',
        icon: '🗄️',
        color: 'red',
        topics: [
            { id: 'database-design', name: 'Database Design', description: 'ER modeling, normalization, and database schemas' },
            { id: 'sql-queries', name: 'SQL Queries', description: 'SELECT, INSERT, UPDATE, DELETE operations' },
            { id: 'transactions', name: 'Transactions', description: 'ACID properties, concurrency control, and recovery' },
            { id: 'indexing', name: 'Indexing', description: 'B-trees, hash indexes, and query optimization' },
            { id: 'distributed-databases', name: 'Distributed Databases', description: 'Distributed transactions and consistency' },
            { id: 'nosql', name: 'NoSQL Databases', description: 'Document, key-value, and graph databases' }
        ]
    },
    'computer-graphics': {
        name: 'Computer Graphics',
        icon: '🎨',
        color: 'pink',
        topics: [
            { id: '2d-graphics', name: '2D Graphics', description: 'Line drawing, circle algorithms, and transformations' },
            { id: '3d-graphics', name: '3D Graphics', description: '3D transformations, projections, and viewing' },
            { id: 'rendering', name: 'Rendering', description: 'Rasterization, ray tracing, and shading models' },
            { id: 'animation', name: 'Animation', description: 'Keyframe animation, interpolation, and physics' },
            { id: 'texture-mapping', name: 'Texture Mapping', description: 'UV mapping, bump mapping, and procedural textures' },
            { id: 'interactive-graphics', name: 'Interactive Graphics', description: 'Event handling, picking, and user interaction' }
        ]
    },
    'artificial-intelligence': {
        name: 'Artificial Intelligence',
        icon: '🤖',
        color: 'indigo',
        topics: [
            { id: 'search-algorithms', name: 'Search Algorithms', description: 'BFS, DFS, A*, and heuristic search' },
            { id: 'knowledge-representation', name: 'Knowledge Representation', description: 'Logic, rules, and semantic networks' },
            { id: 'machine-learning', name: 'Machine Learning', description: 'Supervised, unsupervised, and reinforcement learning' },
            { id: 'neural-networks', name: 'Neural Networks', description: 'Perceptrons, backpropagation, and deep learning' },
            { id: 'natural-language', name: 'Natural Language Processing', description: 'Text processing, parsing, and understanding' },
            { id: 'expert-systems', name: 'Expert Systems', description: 'Rule-based systems and inference engines' }
        ]
    }
};

// Navigation functions
function navigateToYear(year, branch) {
    if (yearBranchData[year] && yearBranchData[year][branch]) {
        const yearBranch = yearBranchData[year][branch];
        // Store year-branch data in sessionStorage for the subject page
        sessionStorage.setItem('currentYearBranch', JSON.stringify({
            year: year,
            branch: branch,
            ...yearBranch
        }));
        window.location.href = 'subject.html';
    } else {
        console.error('Year-Branch combination not found:', year, branch);
        showToast('Year-Branch combination not found', 'error');
    }
}

function navigateToSubject(subjectId) {
    if (subjects[subjectId]) {
        // Store subject data in sessionStorage for the subject page
        sessionStorage.setItem('currentSubject', JSON.stringify({
            id: subjectId,
            ...subjects[subjectId]
        }));
        window.location.href = 'subject.html';
    } else {
        console.error('Subject not found:', subjectId);
        showToast('Subject not found', 'error');
    }
}

function navigateToSubjectFromYearBranch(subjectId, year, branch) {
    // Get the specific subject data from yearBranchData
    const yearBranch = yearBranchData[year] && yearBranchData[year][branch];
    if (!yearBranch) {
        console.error('Year-Branch not found:', year, branch);
        showToast('Year-Branch combination not found', 'error');
        return;
    }
    
    const subject = yearBranch.subjects.find(s => s.id === subjectId);
    if (!subject) {
        console.error('Subject not found:', subjectId, 'in', year, branch);
        showToast('Subject not found', 'error');
        return;
    }
    
    // Create subject data with proper topics based on the subject
    const subjectData = {
        id: subjectId,
        name: subject.name,
        icon: getSubjectIcon(subjectId),
        color: getSubjectColor(subjectId),
        topics: getSubjectTopics(subjectId, year, branch)
    };
    
    console.log('Navigating to subject:', subjectData);
    
    // Store subject data in sessionStorage for the subject page
    sessionStorage.setItem('currentSubject', JSON.stringify(subjectData));
    window.location.href = 'subject.html';
}

// Helper functions for subject data
function getSubjectIcon(subjectId) {
    const iconMap = {
        'data-structures': '📊',
        'digital-logic': '🔧',
        'discrete-math': '🔢',
        'operating-systems': '💻',
        'database-management': '🗄️',
        'computer-graphics': '🎨',
        'artificial-intelligence': '🤖',
        'algorithms': '⚡',
        'computer-networks': '🌐',
        'software-engineering': '🛠️',
        'web-technologies': '🌍',
        'machine-learning': '🧠',
        'information-security': '🔒',
        'cloud-computing': '☁️',
        'big-data': '📈',
        'deep-learning': '🧬',
        'natural-language-processing': '💬',
        'computer-vision': '👁️',
        'compiler-design': '⚙️',
        'distributed-systems': '🔄',
        'microprocessors': '🔌',
        'project-management': '📋',
        'mathematics-1': '📐',
        'physics': '⚛️',
        'chemistry': '🧪',
        'programming': '💻'
    };
    return iconMap[subjectId] || '📚';
}

function getSubjectColor(subjectId) {
    const colorMap = {
        'data-structures': 'blue',
        'digital-logic': 'green',
        'discrete-math': 'purple',
        'operating-systems': 'orange',
        'database-management': 'red',
        'computer-graphics': 'pink',
        'artificial-intelligence': 'indigo',
        'algorithms': 'yellow',
        'computer-networks': 'cyan',
        'software-engineering': 'emerald',
        'web-technologies': 'teal',
        'machine-learning': 'violet',
        'information-security': 'rose',
        'cloud-computing': 'sky',
        'big-data': 'amber',
        'deep-learning': 'fuchsia',
        'natural-language-processing': 'lime',
        'computer-vision': 'slate',
        'compiler-design': 'zinc',
        'distributed-systems': 'neutral',
        'microprocessors': 'stone',
        'project-management': 'gray',
        'mathematics-1': 'blue',
        'physics': 'red',
        'chemistry': 'green',
        'programming': 'purple'
    };
    return colorMap[subjectId] || 'indigo';
}

function getSubjectTopics(subjectId, year, branch) {
    // Define topics for each subject
    const topicMap = {
        'data-structures': [
            { id: 'arrays', name: 'Arrays and Strings', description: 'Learn about array operations and string manipulation' },
            { id: 'linked-lists', name: 'Linked Lists', description: 'Understand single and doubly linked list implementations' },
            { id: 'stacks-queues', name: 'Stacks and Queues', description: 'Explore LIFO and FIFO data structures' },
            { id: 'trees', name: 'Trees', description: 'Binary trees, BST, AVL trees, and tree traversals' },
            { id: 'graphs', name: 'Graphs', description: 'Graph representation and algorithms (BFS, DFS, shortest path)' },
            { id: 'hashing', name: 'Hashing', description: 'Hash tables, collision resolution, and hash functions' }
        ],
        'digital-logic': [
            { id: 'logic-gates', name: 'Logic Gates', description: 'AND, OR, NOT, NAND, NOR, XOR gates and truth tables' },
            { id: 'boolean-algebra', name: 'Boolean Algebra', description: 'Boolean expressions, laws, and simplification' },
            { id: 'combinational-circuits', name: 'Combinational Circuits', description: 'Decoders, encoders, multiplexers, and adders' },
            { id: 'sequential-circuits', name: 'Sequential Circuits', description: 'Flip-flops, registers, and counters' },
            { id: 'cpu-architecture', name: 'CPU Architecture', description: 'Processor design, instruction set, and pipelining' },
            { id: 'memory-systems', name: 'Memory Systems', description: 'Cache memory, virtual memory, and memory hierarchy' }
        ],
        'discrete-math': [
            { id: 'sets-relations', name: 'Sets and Relations', description: 'Set theory, relations, and functions' },
            { id: 'combinatorics', name: 'Combinatorics', description: 'Permutations, combinations, and counting principles' },
            { id: 'graph-theory', name: 'Graph Theory', description: 'Graph properties, paths, cycles, and connectivity' },
            { id: 'logic-propositional', name: 'Propositional Logic', description: 'Logical connectives, truth tables, and inference' },
            { id: 'number-theory', name: 'Number Theory', description: 'Prime numbers, modular arithmetic, and algorithms' },
            { id: 'recurrence-relations', name: 'Recurrence Relations', description: 'Solving recurrence relations and generating functions' }
        ],
        'operating-systems': [
            { id: 'process-management', name: 'Process Management', description: 'Processes, threads, scheduling algorithms' },
            { id: 'memory-management', name: 'Memory Management', description: 'Virtual memory, paging, and segmentation' },
            { id: 'file-systems', name: 'File Systems', description: 'File organization, directories, and file operations' },
            { id: 'deadlocks', name: 'Deadlocks', description: 'Deadlock detection, prevention, and avoidance' },
            { id: 'synchronization', name: 'Synchronization', description: 'Critical sections, semaphores, and monitors' },
            { id: 'i-o-systems', name: 'I/O Systems', description: 'I/O hardware, device drivers, and disk scheduling' }
        ],
        'database-management': [
            { id: 'database-design', name: 'Database Design', description: 'ER modeling, normalization, and database schemas' },
            { id: 'sql-queries', name: 'SQL Queries', description: 'SELECT, INSERT, UPDATE, DELETE operations' },
            { id: 'transactions', name: 'Transactions', description: 'ACID properties, concurrency control, and recovery' },
            { id: 'indexing', name: 'Indexing', description: 'B-trees, hash indexes, and query optimization' },
            { id: 'distributed-databases', name: 'Distributed Databases', description: 'Distributed transactions and consistency' },
            { id: 'nosql', name: 'NoSQL Databases', description: 'Document, key-value, and graph databases' }
        ],
        'computer-graphics': [
            { id: '2d-graphics', name: '2D Graphics', description: 'Line drawing, circle algorithms, and transformations' },
            { id: '3d-graphics', name: '3D Graphics', description: '3D transformations, projections, and viewing' },
            { id: 'rendering', name: 'Rendering', description: 'Rasterization, ray tracing, and shading models' },
            { id: 'animation', name: 'Animation', description: 'Keyframe animation, interpolation, and physics' },
            { id: 'texture-mapping', name: 'Texture Mapping', description: 'UV mapping, bump mapping, and procedural textures' },
            { id: 'interactive-graphics', name: 'Interactive Graphics', description: 'Event handling, picking, and user interaction' }
        ],
        'artificial-intelligence': [
            { id: 'search-algorithms', name: 'Search Algorithms', description: 'BFS, DFS, A*, and heuristic search' },
            { id: 'knowledge-representation', name: 'Knowledge Representation', description: 'Logic, rules, and semantic networks' },
            { id: 'machine-learning', name: 'Machine Learning', description: 'Supervised, unsupervised, and reinforcement learning' },
            { id: 'neural-networks', name: 'Neural Networks', description: 'Perceptrons, backpropagation, and deep learning' },
            { id: 'natural-language', name: 'Natural Language Processing', description: 'Text processing, parsing, and understanding' },
            { id: 'expert-systems', name: 'Expert Systems', description: 'Rule-based systems and inference engines' }
        ]
    };
    
    return topicMap[subjectId] || [
        { id: 'introduction', name: 'Introduction', description: 'Basic concepts and fundamentals' },
        { id: 'theory', name: 'Theory', description: 'Theoretical concepts and principles' },
        { id: 'practical', name: 'Practical Applications', description: 'Hands-on exercises and implementations' },
        { id: 'advanced', name: 'Advanced Topics', description: 'Advanced concepts and real-world applications' }
    ];
}

function navigateToTopic(subjectId, topicId) {
    const subject = subjects[subjectId];
    if (subject) {
        const topic = subject.topics.find(t => t.id === topicId);
        if (topic) {
            // Store topic data in sessionStorage for the simulation page
            sessionStorage.setItem('currentTopic', JSON.stringify({
                subjectId,
                subjectName: subject.name,
                ...topic
            }));
            window.location.href = 'simulation.html';
        } else {
            console.error('Topic not found:', topicId);
            showToast('Topic not found', 'error');
        }
    }
}

// Load subject page content
function loadSubjectPage() {
    // Check for year-branch data first (new structure)
    const yearBranchData = JSON.parse(sessionStorage.getItem('currentYearBranch') || '{}');
    const subjectData = JSON.parse(sessionStorage.getItem('currentSubject') || '{}');
    
    console.log('Loading subject page with data:', { yearBranchData, subjectData });
    
    let currentData = null;
    let isYearBranch = false;
    
    if (yearBranchData.year && yearBranchData.branch) {
        currentData = yearBranchData;
        isYearBranch = true;
        console.log('Using year-branch data:', currentData);
    } else if (subjectData.id) {
        currentData = subjectData;
        isYearBranch = false;
        console.log('Using subject data:', currentData);
    } else {
        console.log('No data found, redirecting to index');
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${currentData.name} - VisualizeIT`;
    
    // Update header
    const header = document.querySelector('.subject-header');
    if (header) {
        header.innerHTML = `
            <div class="flex items-center mb-4">
                <span class="text-4xl mr-4">${currentData.icon}</span>
                <div>
                    <h1 class="text-3xl md:text-4xl font-bold text-gray-900">${currentData.name}</h1>
                    <p class="text-lg text-gray-600">Interactive simulations and quizzes</p>
                </div>
            </div>
        `;
    }
    
    // Load subjects/topics
    const topicsContainer = document.getElementById('topicsContainer');
    if (topicsContainer) {
        console.log('Loading topics container, isYearBranch:', isYearBranch);
        if (isYearBranch) {
            // Show subjects for the year-branch
            console.log('Subjects to show:', currentData.subjects);
            if (currentData.subjects && currentData.subjects.length > 0) {
                topicsContainer.innerHTML = currentData.subjects.map(subject => `
                    <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1" 
                         onclick="navigateToSubjectFromYearBranch('${subject.id}', '${currentData.year}', '${currentData.branch}')">
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">${subject.name}</h3>
                        <p class="text-gray-600 mb-4">${subject.description}</p>
                        <div class="flex items-center text-indigo-600 font-medium">
                            <span>Explore Subject</span>
                            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </div>
                    </div>
                `).join('');
            } else {
                topicsContainer.innerHTML = `
                    <div class="text-center py-8 text-gray-500">
                        <div class="text-4xl mb-4">📚</div>
                        <p>No subjects found for this year and branch</p>
                    </div>
                `;
            }
        } else {
            // Show topics for the subject (legacy)
            console.log('Topics to show:', currentData.topics);
            if (currentData.topics && currentData.topics.length > 0) {
                topicsContainer.innerHTML = currentData.topics.map(topic => `
                    <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1" 
                         onclick="navigateToTopic('${currentData.id}', '${topic.id}')">
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">${topic.name}</h3>
                        <p class="text-gray-600 mb-4">${topic.description}</p>
                        <div class="flex items-center text-indigo-600 font-medium">
                            <span>Explore Simulation</span>
                            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </div>
                    </div>
                `).join('');
            } else {
                topicsContainer.innerHTML = `
                    <div class="text-center py-8 text-gray-500">
                        <div class="text-4xl mb-4">🎮</div>
                        <p>No topics found for this subject</p>
                    </div>
                `;
            }
        }
    }
}

// Load simulation page content
function loadSimulationPage() {
    const topicData = JSON.parse(sessionStorage.getItem('currentTopic') || '{}');
    
    if (!topicData.id) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${topicData.name} - ${topicData.subjectName} - VisualizeIT`;
    
    // Update header
    const header = document.querySelector('.simulation-header');
    if (header) {
        header.innerHTML = `
            <div class="mb-6">
                <nav class="text-sm text-gray-500 mb-2">
                    <a href="index.html" class="hover:text-indigo-600">Home</a> > 
                    <a href="subject.html" class="hover:text-indigo-600">${topicData.subjectName}</a> > 
                    <span class="text-gray-900">${topicData.name}</span>
                </nav>
                <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">${topicData.name}</h1>
                <p class="text-lg text-gray-600">${topicData.description}</p>
            </div>
        `;
    }
    
    // Load simulation placeholder or actual simulation
    const simulationContainer = document.getElementById('simulationContainer');
    if (simulationContainer) {
        // Check if this is a digital logic topic that should load logicgateslab
        if (topicData.subjectId === 'digital-logic' && topicData.id === 'logic-gates') {
            simulationContainer.innerHTML = `
                <div class="simulation-container">
                    <div class="bg-white rounded-xl p-4 shadow-lg">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-xl font-semibold text-gray-900">Logic Gates Lab</h3>
                            <a href="file:///C:/Users/kusha/Desktop/VisualizeIT/logicgateslab/index.html" target="_blank" 
                               class="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                                Open Full Screen
                            </a>
                        </div>
                        <iframe src="file:///C:/Users/kusha/Desktop/VisualizeIT/logicgateslab/index.html" 
                                class="w-full h-96 border-0 rounded-lg"
                                title="Logic Gates Lab Simulation">
                        </iframe>
                    </div>
                </div>
            `;
        } else {
            // Default placeholder for other simulations
            simulationContainer.innerHTML = `
                <div class="simulation-container">
                    <div class="simulation-placeholder">
                        <div class="text-center">
                            <div class="text-6xl mb-4">🎮</div>
                            <h3 class="text-2xl font-semibold mb-2">Interactive Simulation</h3>
                            <p class="text-lg mb-4">This simulation will be embedded here</p>
                            <p class="text-sm opacity-75">Future integration with PhET, Godot, or Manim</p>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    // Load quiz
    loadQuiz(topicData.subjectId, topicData.id);
}

// Quiz system
function loadQuiz(subjectId, topicId) {
    const quizContainer = document.getElementById('quizContainer');
    if (!quizContainer) return;
    
    // Sample quiz questions (in a real app, these would come from a database)
    const quizQuestions = getQuizQuestions(subjectId, topicId);
    
    quizContainer.innerHTML = `
        <div class="quiz-container rounded-xl p-6 text-white">
            <h3 class="text-2xl font-bold mb-6 text-center">Test Your Knowledge</h3>
            <div id="quizQuestions">
                ${quizQuestions.map((q, index) => `
                    <div class="quiz-question rounded-lg p-4 mb-4" data-question="${index}">
                        <h4 class="text-lg font-semibold mb-3">${index + 1}. ${q.question}</h4>
                        <div class="space-y-2">
                            ${q.options.map((option, optIndex) => `
                                <div class="quiz-option p-3 rounded-lg cursor-pointer border-2 border-transparent hover:border-white" 
                                     data-option="${optIndex}" onclick="selectAnswer(${index}, ${optIndex})">
                                    ${String.fromCharCode(65 + optIndex)}. ${option}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="text-center mt-6">
                <button id="submitQuiz" class="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors" 
                        onclick="submitQuiz('${subjectId}', '${topicId}')">
                    Submit Quiz
                </button>
            </div>
        </div>
    `;
}

// Sample quiz questions (replace with real data)
function getQuizQuestions(subjectId, topicId) {
    const questionBank = {
        'data-structures': {
            'arrays': [
                {
                    question: "What is the time complexity of accessing an element in an array?",
                    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
                    correct: 0
                },
                {
                    question: "Which data structure follows LIFO principle?",
                    options: ["Queue", "Stack", "Array", "Linked List"],
                    correct: 1
                },
                {
                    question: "What is the space complexity of a binary search tree?",
                    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
                    correct: 2
                }
            ]
        },
        'digital-logic': {
            'logic-gates': [
                {
                    question: "Which gate outputs 1 only when all inputs are 1?",
                    options: ["OR", "AND", "NOT", "XOR"],
                    correct: 1
                },
                {
                    question: "What is the output of NAND gate when both inputs are 1?",
                    options: ["0", "1", "Undefined", "High impedance"],
                    correct: 0
                }
            ]
        }
    };
    
    return questionBank[subjectId]?.[topicId] || [
        {
            question: "This is a sample question for the topic?",
            options: ["Option A", "Option B", "Option C", "Option D"],
            correct: 0
        }
    ];
}

// Quiz interaction functions
let selectedAnswers = {};

function selectAnswer(questionIndex, optionIndex) {
    // Remove previous selection
    const question = document.querySelector(`[data-question="${questionIndex}"]`);
    const options = question.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.classList.remove('selected'));
    
    // Add selection to current option
    options[optionIndex].classList.add('selected');
    
    // Store answer
    selectedAnswers[questionIndex] = optionIndex;
}

function submitQuiz(subjectId, topicId) {
    const questions = getQuizQuestions(subjectId, topicId);
    let score = 0;
    const answers = [];
    
    questions.forEach((q, index) => {
        const selected = selectedAnswers[index];
        const isCorrect = selected === q.correct;
        if (isCorrect) score++;
        
        answers.push({
            question: q.question,
            selected: selected,
            correct: q.correct,
            isCorrect: isCorrect
        });
    });
    
    // Save quiz result
    const result = saveQuizResult(subjectId, topicId, score, questions.length, answers);
    
    // Show results
    showQuizResults(score, questions.length, answers);
    
    // Save simulation if user is authenticated
    if (isAuthenticated()) {
        const saveBtn = document.getElementById('saveSimulationBtn');
        if (saveBtn) {
            saveBtn.style.display = 'block';
        }
    }
}

function showQuizResults(score, total, answers) {
    const quizContainer = document.getElementById('quizContainer');
    const percentage = Math.round((score / total) * 100);
    
    let resultColor = 'red';
    let resultMessage = 'Keep practicing!';
    
    if (percentage >= 80) {
        resultColor = 'green';
        resultMessage = 'Excellent work!';
    } else if (percentage >= 60) {
        resultColor = 'yellow';
        resultMessage = 'Good job!';
    }
    
    quizContainer.innerHTML = `
        <div class="text-center">
            <div class="text-6xl mb-4">${getResultEmoji(percentage)}</div>
            <h3 class="text-3xl font-bold mb-2">Quiz Complete!</h3>
            <p class="text-xl mb-4">You scored ${score}/${total} (${percentage}%)</p>
            <p class="text-lg mb-6">${resultMessage}</p>
            
            <div class="space-y-2 mb-6">
                ${answers.map((answer, index) => `
                    <div class="p-3 rounded-lg ${answer.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                        <strong>Q${index + 1}:</strong> ${answer.question}
                        <br>
                        <strong>Your answer:</strong> ${String.fromCharCode(65 + answer.selected)} 
                        ${answer.isCorrect ? '✅' : '❌'}
                        ${!answer.isCorrect ? `<br><strong>Correct answer:</strong> ${String.fromCharCode(65 + answer.correct)}` : ''}
                    </div>
                `).join('')}
            </div>
            
            <button onclick="location.reload()" class="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Try Again
            </button>
        </div>
    `;
}

function getResultEmoji(percentage) {
    if (percentage >= 80) return '🎉';
    if (percentage >= 60) return '👍';
    return '📚';
}

// Digital Logic Quiz
function loadDigitalLogicQuiz() {
    const quizContainer = document.getElementById('digitalLogicQuiz');
    if (!quizContainer) return;
    
    const questions = [
        {
            question: "Which logic gate outputs 1 only when all inputs are 1?",
            options: ["OR", "AND", "NOT", "XOR"],
            correct: 1
        },
        {
            question: "What is the output of a NAND gate when both inputs are 1?",
            options: ["0", "1", "Undefined", "High impedance"],
            correct: 0
        },
        {
            question: "Which gate implements the logical OR operation?",
            options: ["AND", "OR", "NOT", "NAND"],
            correct: 1
        },
        {
            question: "What is the output of an XOR gate when both inputs are the same?",
            options: ["0", "1", "Depends on input", "Undefined"],
            correct: 0
        },
        {
            question: "Which gate is the complement of the AND gate?",
            options: ["OR", "NAND", "NOR", "XOR"],
            correct: 1
        }
    ];
    
    quizContainer.innerHTML = questions.map((q, index) => `
        <div class="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h4 class="text-lg font-semibold text-gray-900 mb-4">${index + 1}. ${q.question}</h4>
            <div class="space-y-3">
                ${q.options.map((option, optIndex) => `
                    <label class="flex items-center p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                        <input type="radio" name="question${index}" value="${optIndex}" class="mr-3">
                        <span class="text-gray-700">${option}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Submit Digital Logic Quiz
function submitDigitalLogicQuiz() {
    const questions = [
        { correct: 1 },
        { correct: 0 },
        { correct: 1 },
        { correct: 0 },
        { correct: 1 }
    ];
    
    let score = 0;
    const results = [];
    
    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        const isCorrect = selected && parseInt(selected.value) === q.correct;
        if (isCorrect) score++;
        
        results.push({
            question: index + 1,
            isCorrect: isCorrect,
            selected: selected ? parseInt(selected.value) : -1,
            correct: q.correct
        });
    });
    
    const percentage = Math.round((score / questions.length) * 100);
    
    const quizContainer = document.getElementById('digitalLogicQuiz');
    quizContainer.innerHTML = `
        <div class="text-center">
            <div class="text-6xl mb-4">${percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '📚'}</div>
            <h3 class="text-3xl font-bold mb-2 text-gray-900">Quiz Complete!</h3>
            <p class="text-xl mb-4 text-gray-600">You scored ${score}/${questions.length} (${percentage}%)</p>
            <p class="text-lg mb-6 text-gray-600">${percentage >= 80 ? 'Excellent work!' : percentage >= 60 ? 'Good job!' : 'Keep practicing!'}</p>
            
            <div class="space-y-3 mb-6">
                ${results.map((result, index) => `
                    <div class="p-4 rounded-lg ${result.isCorrect ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}">
                        <strong>Question ${result.question}:</strong> ${result.isCorrect ? '✅ Correct' : '❌ Incorrect'}
                        ${!result.isCorrect ? `<br><span class="text-sm">Correct answer was option ${String.fromCharCode(65 + result.correct)}</span>` : ''}
                    </div>
                `).join('')}
            </div>
            
            <button onclick="location.reload()" class="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700">
                Try Again
            </button>
        </div>
    `;
}

// Initialize page based on current location
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch (currentPage) {
        case 'subject.html':
            loadSubjectPage();
            break;
        case 'simulation.html':
            loadSimulationPage();
            break;
        case 'dashboard.html':
            loadDashboard();
            break;
        case 'digital-logic-simulation.html':
            loadDigitalLogicQuiz();
            break;
        default:
            // Home page - no additional initialization needed
            break;
    }
    
    // Add event listener for digital logic quiz submit button
    const submitBtn = document.getElementById('submitDigitalQuiz');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitDigitalLogicQuiz);
    }
});

// Utility functions
function showToast(message, type = 'info') {
    // This function is defined in auth.js, but we'll add a fallback here
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(message);
    }
}
