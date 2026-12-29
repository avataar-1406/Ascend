/**
 * ASCEND 3.0 — authoritative learning content.
 * Used by the seeder to populate departments → subjects → units → topics and the
 * editable 2027 roadmap skeleton. Everything here is *planned curriculum*, never
 * a claim of completed work.
 */

export type SeedUnit = { name: string; topics: string[] };
export type SeedSubject = {
  name: string;
  code?: string;
  category?: string;
  credits?: number;
  semester?: string;
  description?: string;
  units: SeedUnit[];
};
export type SeedDepartment = {
  key: string;
  name: string;
  description: string;
  accent: string;
  subjects: SeedSubject[];
};

const u = (name: string, ...topics: string[]): SeedUnit => ({ name, topics });

export const DEPARTMENTS: SeedDepartment[] = [
  {
    key: "gate",
    name: "GATE ECE",
    description: "GATE 2028 Electronics & Communication syllabus, tracked topic by topic.",
    accent: "#4285FF",
    subjects: [
      {
        name: "Engineering Mathematics",
        category: "gate",
        description: "Core mathematics paper — 15% of GATE ECE.",
        units: [
          u(
            "Linear Algebra",
            "Vector spaces",
            "Linear dependence & independence",
            "Basis and dimension",
            "Matrices & determinants",
            "Rank and inverse",
            "Eigenvalues & eigenvectors",
          ),
          u(
            "Calculus",
            "Limits, continuity & differentiability",
            "Maxima & minima",
            "Definite & improper integrals",
            "Partial derivatives",
            "Mean value theorems",
            "Taylor series",
          ),
          u(
            "Differential Equations",
            "First order linear ODE",
            "Higher order linear ODE",
            "Method of variation of parameters",
            "Cauchy–Euler equation",
            "Partial differential equations basics",
          ),
          u(
            "Probability and Statistics",
            "Axioms of probability",
            "Conditional probability & Bayes theorem",
            "Random variables & distributions",
            "Mean, median, mode & standard deviation",
            "Binomial, Poisson & Normal distributions",
            "Joint & conditional distributions",
          ),
          u("Numerical Methods", "Bisection method", "Newton–Raphson method", "Secant method", "Trapezoidal & Simpson's rule"),
        ],
      },
      {
        name: "Network Theory",
        category: "gate",
        units: [
          u("Circuit Fundamentals", "Basic Circuit Concepts", "KCL and KVL", "Mesh Analysis", "Nodal Analysis"),
          u("Network Theorems", "Network Theorems — superposition, Thevenin, Norton, max power transfer"),
          u("Transient & AC Analysis", "Transient Analysis", "AC Analysis", "Resonance"),
          u("Advanced Networks", "Two-Port Networks", "Graph Theory", "Laplace Transform Applications"),
        ],
      },
      {
        name: "Signals and Systems",
        category: "gate",
        units: [
          u(
            "Signal Fundamentals",
            "Continuous-Time Signals",
            "Discrete-Time Signals",
            "Elementary Signals",
            "Signal Classification",
          ),
          u(
            "Systems & LTI",
            "System Classification",
            "Linear Time-Invariant Systems",
            "Convolution",
            "Impulse Response",
            "Stability and Causality",
          ),
          u(
            "Transforms & Frequency Domain",
            "Fourier Series",
            "Fourier Transform",
            "Laplace Transform",
            "Z-Transform",
            "Frequency Response",
          ),
          u("Sampling", "Sampling Theorem"),
        ],
      },
      {
        name: "Electronic Devices",
        category: "gate",
        units: [
          u("Semiconductor Physics", "Semiconductor Fundamentals", "Energy Bands", "Intrinsic and Extrinsic Semiconductors"),
          u("Junctions & Diodes", "PN Junction", "Diodes", "Zener Diode"),
          u("Transistors", "BJT", "MOSFET", "JFET", "CMOS Fundamentals"),
          u("Characterisation", "Device Characteristics"),
        ],
      },
      {
        name: "Analog Circuits",
        category: "gate",
        units: [
          u("Diode Applications", "Diode Circuits", "Rectifiers", "Clippers and Clampers"),
          u(
            "Amplifiers",
            "BJT Amplifiers",
            "MOSFET Amplifiers",
            "Biasing",
            "Small-Signal Analysis",
            "Frequency Response",
          ),
          u("Feedback & Op-Amps", "Feedback Amplifiers", "Operational Amplifiers", "Oscillators", "Active Filters"),
        ],
      },
      {
        name: "Digital Circuits",
        category: "gate",
        units: [
          u("Number Systems & Boolean Algebra", "Number Systems", "Boolean Algebra", "Logic Gates", "Karnaugh Maps"),
          u(
            "Combinational Logic",
            "Combinational Logic",
            "Multiplexers",
            "Demultiplexers",
            "Encoders",
            "Decoders",
            "Adders",
            "Subtractors",
            "Comparators",
          ),
          u("Sequential Logic", "Latches", "Flip-Flops", "Registers", "Counters", "FSM"),
          u("Memory & Conversion", "Memory", "ADC and DAC"),
        ],
      },
      {
        name: "Control Systems",
        category: "gate",
        units: [
          u("Modelling", "Mathematical Modelling", "Transfer Functions", "Block Diagrams", "Signal Flow Graphs"),
          u("Time Response & Stability", "Time Response", "Stability", "Routh-Hurwitz"),
          u("Root Locus & Frequency Response", "Root Locus", "Frequency Response", "Bode Plots", "Nyquist Criterion"),
          u("State Space", "State-Space Analysis"),
        ],
      },
      {
        name: "Communication Systems",
        category: "gate",
        units: [
          u("Analog Communication", "Analog Communication", "Amplitude Modulation", "Frequency Modulation", "Phase Modulation"),
          u(
            "Digital Communication",
            "Sampling",
            "PCM",
            "Digital Modulation",
            "ASK",
            "FSK",
            "PSK",
            "QAM",
          ),
          u("Information Theory & Noise", "Information Theory", "Noise", "Probability of Error"),
        ],
      },
      {
        name: "Electromagnetics",
        category: "gate",
        units: [
          u("Mathematical Foundations", "Vector Calculus", "Electrostatics", "Magnetostatics"),
          u(
            "Maxwell & Waves",
            "Maxwell's Equations",
            "Electromagnetic Waves",
            "Boundary Conditions",
            "Plane Waves",
            "Polarisation",
            "Reflection and Refraction",
          ),
          u("Guiding Structures & Radiation", "Transmission Lines", "Waveguides", "Antennas"),
        ],
      },
      {
        name: "General Aptitude",
        category: "gate",
        units: [
          u("Verbal & Analytical", "Verbal Aptitude", "Analytical Reasoning"),
          u("Quantitative & Spatial", "Quantitative Aptitude", "Numerical Ability", "Spatial Aptitude"),
        ],
      },
    ],
  },
  {
    key: "dsa",
    name: "C++ & DSA",
    description: "C++ fundamentals and a complete data-structures & algorithms curriculum.",
    accent: "#26D9FF",
    subjects: [
      {
        name: "C++ Fundamentals",
        category: "programming",
        units: [
          u("Language Basics", "Syntax", "Variables", "Data Types", "Operators", "Conditional Statements", "Loops"),
          u("Functions & Memory", "Functions", "Arrays", "Strings", "Pointers", "References", "Recursion"),
          u("Object Oriented C++", "Classes and Objects", "Inheritance", "Polymorphism", "Encapsulation"),
          u("STL & Complexity", "STL", "Time Complexity", "Space Complexity"),
        ],
      },
      {
        name: "Arrays and Strings",
        category: "dsa",
        units: [u("Patterns", "Array Traversal", "Prefix Sum", "Kadane's Algorithm", "Two Pointers", "Sliding Window", "String Manipulation")],
      },
      {
        name: "Searching and Sorting",
        category: "dsa",
        units: [u("Search & Sort", "Linear Search", "Binary Search", "Bubble Sort", "Selection Sort", "Insertion Sort", "Merge Sort", "Quick Sort")],
      },
      { name: "Hashing", category: "dsa", units: [u("Hashing", "Hash Maps", "Hash Sets", "Frequency Counting")] },
      { name: "Recursion", category: "dsa", units: [u("Recursion", "Recursive Problems", "Backtracking", "Subsets", "Permutations")] },
      {
        name: "Linked Lists",
        category: "dsa",
        units: [u("Linked Lists", "Singly Linked Lists", "Doubly Linked Lists", "Reversal", "Cycle Detection")],
      },
      {
        name: "Stacks and Queues",
        category: "dsa",
        units: [u("Stacks & Queues", "Stack Operations", "Queue Operations", "Monotonic Stack", "Priority Queue")],
      },
      { name: "Trees", category: "dsa", units: [u("Trees", "Binary Trees", "Traversals", "BST", "Heaps", "Tree Problems")] },
      {
        name: "Graphs",
        category: "dsa",
        units: [u("Graphs", "Graph Representation", "BFS", "DFS", "Shortest Path", "Topological Sorting")],
      },
      {
        name: "Advanced Algorithms",
        category: "dsa",
        units: [u("Advanced", "Greedy", "Dynamic Programming", "Memoization", "Tabulation", "Advanced Graph Algorithms")],
      },
    ],
  },
  {
    key: "python",
    name: "Python Programming",
    description: "Python from fundamentals to data tooling and backend engineering.",
    accent: "#8657FF",
    subjects: [
      {
        name: "Python Fundamentals",
        category: "programming",
        units: [
          u("Core Language", "Variables", "Data Types", "Operators", "Input and Output", "Conditional Statements", "Loops"),
          u("Functions & Strings", "Functions", "Strings"),
          u("Collections", "Lists", "Tuples", "Sets", "Dictionaries"),
        ],
      },
      {
        name: "Intermediate Python",
        category: "programming",
        units: [
          u("Functional Python", "List Comprehensions", "Lambda", "Recursion", "Decorators"),
          u("Engineering Python", "Exception Handling", "File Handling", "Modules", "Packages", "OOP"),
          u("Runtime Concepts", "Iterators", "Generators"),
        ],
      },
      {
        name: "Advanced Python & Tools",
        category: "programming",
        units: [
          u("Data Stack", "NumPy", "Pandas", "Matplotlib", "Seaborn"),
          u("Engineering Stack", "SQL", "JSON", "REST APIs", "FastAPI", "Git and GitHub", "Virtual Environments"),
        ],
      },
    ],
  },
  {
    key: "aiml",
    name: "AI & Machine Learning",
    description: "From mathematical foundations to modern applied AI systems.",
    accent: "#C05BFF",
    subjects: [
      {
        name: "Mathematics for AI",
        category: "aiml",
        units: [u("Foundations", "Linear Algebra", "Probability", "Statistics", "Calculus", "Optimisation")],
      },
      {
        name: "Machine Learning",
        category: "aiml",
        units: [
          u(
            "Core ML",
            "AI Fundamentals",
            "ML Fundamentals",
            "Data Preprocessing",
            "Regression",
            "Classification",
            "Clustering",
            "Decision Trees",
            "Random Forest",
            "Feature Engineering",
            "Model Evaluation",
          ),
        ],
      },
      {
        name: "Deep Learning",
        category: "aiml",
        units: [
          u(
            "Neural Systems",
            "Neural Networks",
            "Perceptrons",
            "Activation Functions",
            "Backpropagation",
            "CNN",
            "RNN",
            "Transformers",
            "Deep Learning Frameworks",
          ),
        ],
      },
      {
        name: "Modern AI",
        category: "aiml",
        units: [
          u(
            "Applied AI",
            "PyTorch",
            "TensorFlow",
            "Hugging Face",
            "LLMs",
            "Prompt Engineering",
            "Embeddings",
            "Vector Databases",
            "Retrieval-Augmented Generation",
            "AI Agents",
            "Model Deployment",
          ),
        ],
      },
    ],
  },
  {
    key: "hardware",
    name: "Semiconductor & Hardware",
    description: "Digital design, HDL, VLSI, embedded systems and GPU engineering.",
    accent: "#26D9FF",
    subjects: [
      {
        name: "Digital Electronics",
        category: "hardware",
        units: [
          u(
            "Foundations",
            "Logic Gates",
            "Boolean Algebra",
            "Combinational Circuits",
            "Sequential Circuits",
            "Flip-Flops",
            "Registers",
            "Counters",
            "FSM",
          ),
        ],
      },
      {
        name: "HDL",
        category: "hardware",
        units: [u("Hardware Description", "Verilog", "SystemVerilog", "VHDL", "Testbenches", "RTL Design", "Simulation")],
      },
      {
        name: "Digital Design",
        category: "hardware",
        units: [
          u(
            "Implementation",
            "Synthesis",
            "Timing Analysis",
            "Static Timing Analysis",
            "Clock Domains",
            "Power, Performance and Area",
            "Design Constraints",
          ),
        ],
      },
      {
        name: "VLSI",
        category: "hardware",
        units: [
          u(
            "VLSI Engineering",
            "CMOS Fundamentals",
            "MOSFET Technology",
            "Logic Design",
            "Physical Design",
            "ASIC Design Flow",
            "Verification",
            "FPGA Implementation",
          ),
        ],
      },
      {
        name: "Embedded Systems",
        category: "hardware",
        units: [
          u(
            "Embedded Practice",
            "Microcontrollers",
            "Arduino",
            "Sensors",
            "GPIO",
            "UART",
            "SPI",
            "I2C",
            "Embedded C",
            "Hardware Debugging",
          ),
        ],
      },
      {
        name: "GPU Engineering",
        category: "hardware",
        units: [
          u(
            "Parallel Hardware",
            "GPU Architecture",
            "CPU vs GPU",
            "Parallel Computing",
            "CUDA Fundamentals",
            "Memory Hierarchy",
            "GPU Programming Concepts",
          ),
        ],
      },
    ],
  },
  {
    key: "english",
    name: "English & Communication",
    description: "Speaking, writing, presentations and interview communication.",
    accent: "#C05BFF",
    subjects: [
      {
        name: "English & Communication",
        category: "communication",
        units: [
          u("Speaking", "English Speaking", "Pronunciation", "Fluency practice"),
          u("Language", "Vocabulary", "Grammar"),
          u(
            "Professional",
            "Public Speaking",
            "Presentation Skills",
            "Interview Preparation",
            "Group Discussions",
            "Technical Communication",
          ),
        ],
      },
    ],
  },
  {
    key: "college",
    name: "College Academics",
    description: "SRM University Delhi-NCR, Uttar Pradesh — B.Tech ECE, Semester IV.",
    accent: "#4285FF",
    subjects: [
      {
        name: "Electromagnetic Waves",
        code: "ECE-IV-01",
        credits: 4,
        semester: "IV",
        category: "college",
        units: [
          u(
            "Unit 1 — Electrostatics & Maxwell",
            "Coulomb's law and electric field",
            "Gauss's law and applications",
            "Maxwell's equations — differential form",
          ),
          u("Unit 2 — Plane Waves", "Wave equation in free space", "Polarisation", "Poynting vector"),
          u("Unit 3 — Reflection & Refraction", "Normal incidence", "Oblique incidence & Snell's law", "Brewster angle"),
          u("Unit 4 — Transmission Lines & Waveguides", "Transmission line parameters", "Smith chart basics", "Rectangular waveguides"),
          u("Unit 5 — Antennas", "Antenna parameters", "Dipole antennas", "Antenna arrays"),
        ],
      },
      {
        name: "Computer Architecture",
        code: "ECE-IV-02",
        credits: 4,
        semester: "IV",
        category: "college",
        units: [
          u("Unit 1 — Instruction Set Architecture", "RISC vs CISC", "Addressing modes", "Instruction formats"),
          u("Unit 2 — Pipelining", "Pipeline hazards", "Data forwarding", "Branch prediction"),
          u("Unit 3 — Memory Hierarchy", "Cache mapping", "Cache replacement & write policies", "Virtual memory & TLB"),
          u("Unit 4 — Parallel & I/O", "Multiprocessor basics", "I/O organisation", "DMA"),
        ],
      },
      {
        name: "Probability Theory and Stochastic Processes",
        code: "ECE-IV-03",
        credits: 4,
        semester: "IV",
        category: "college",
        units: [
          u("Unit 1 — Probability", "Axioms & conditional probability", "Bayes theorem", "Independence"),
          u("Unit 2 — Random Variables", "PDF & CDF", "Expectation & moments", "Transformations of random variables"),
          u("Unit 3 — Multiple Random Variables", "Joint distributions", "Correlation & covariance", "Central limit theorem"),
          u("Unit 4 — Stochastic Processes", "Stationarity", "Autocorrelation & power spectral density", "Ergodic processes", "Markov chains"),
          u("Unit 5 — Noise", "White noise", "Noise figure", "Narrowband noise"),
        ],
      },
      {
        name: "Biology",
        code: "ECE-IV-04",
        credits: 3,
        semester: "IV",
        category: "college",
        units: [
          u("Unit 1 — Cell Biology", "Cell structure", "Cell organelles", "Cell division"),
          u("Unit 2 — Biomolecules & Genetics", "Carbohydrates, proteins & lipids", "DNA, RNA & replication", "Mendelian genetics"),
          u("Unit 3 — Physiology", "Human physiology basics", "Neurons & signalling", "Biomedical instrumentation"),
          u("Unit 4 — Applied Biology", "Biotechnology basics", "Bio-inspired engineering", "Biosensors"),
        ],
      },
      {
        name: "Engineering Mechanics",
        code: "ECE-IV-05",
        credits: 3,
        semester: "IV",
        category: "college",
        units: [
          u("Unit 1 — Statics", "Force systems & equilibrium", "Trusses & frames", "Friction"),
          u("Unit 2 — Centroid & Moment of Inertia", "Centroid of areas", "Moment of inertia", "Parallel axis theorem"),
          u("Unit 3 — Dynamics", "Kinematics of particles", "Kinetics — Newton's laws", "Work–energy & impulse–momentum"),
          u("Unit 4 — Applications", "Beams & supports", "Stress and strain basics", "Simple machines"),
        ],
      },
      {
        name: "Soft Skills and Interpersonal Communication",
        code: "ECE-IV-06",
        credits: 2,
        semester: "IV",
        category: "college",
        units: [
          u("Unit 1 — Professional Communication", "Verbal & non-verbal communication", "Listening skills", "Email & report writing"),
          u("Unit 2 — Interpersonal Skills", "Teamwork", "Emotional intelligence", "Conflict resolution"),
          u("Unit 3 — Workplace Readiness", "Presentation skills", "Interview preparation", "Group discussion"),
          u("Unit 4 — Ethics & Leadership", "Professional ethics", "Leadership styles", "Time management"),
        ],
      },
      {
        name: "Mini Project / Electronic Design Workshop",
        code: "ECE-IV-07",
        credits: 2,
        semester: "IV",
        category: "college",
        units: [
          u("Unit 1 — Design Process", "Problem definition", "Component selection", "Circuit design & simulation"),
          u("Unit 2 — Prototyping", "Breadboard prototyping", "Soldering & wiring", "Testing & measurement"),
          u("Unit 3 — Documentation", "Circuit diagrams", "Report writing", "Presentation & demo"),
          u("Unit 4 — Review", "Cost & BOM", "Safety practices", "Design iteration"),
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 2027 master roadmap plan (editable skeleton, all items = planned)    */
/* ------------------------------------------------------------------ */

export type MonthPlan = {
  month: number;
  headline: string;
  objectives: string;
  learningTargets: string;
  academicTargets: string;
  projectTargets: string;
  milestone: string;
  focus: { department: string; subject: string; tasks: { title: string; minutes?: number; priority?: string }[] }[];
};

export const ROADMAP_2027: MonthPlan[] = [
  {
    month: 1,
    headline: "Foundation Reset",
    objectives:
      "Rebuild momentum after the winter break. Establish daily study rhythm, finish the mathematics base for GATE and start the C++ / Python tracks from zero.",
    learningTargets: "Engineering Mathematics: Linear Algebra + Calculus. C++ syntax to STL. Python core language.",
    academicTargets: "Semester IV ongoing — keep attendance above target. Collect all Semester IV syllabus copies and lab manuals.",
    projectTargets: "Set up the ASCEND workflow: daily review, habit tracking and study-session logging.",
    milestone: "Complete Linear Algebra and Calculus units, and 10 C++ fundamentals topics.",
    focus: [
      { department: "gate", subject: "Engineering Mathematics", tasks: [{ title: "Linear Algebra — vector spaces & matrices", minutes: 90 }, { title: "Eigenvalues & eigenvectors practice set", minutes: 60 }] },
      { department: "gate", subject: "Engineering Mathematics", tasks: [{ title: "Calculus — limits & differentiability", minutes: 90 }, { title: "Maxima–minima + integrals problem sheet", minutes: 60 }] },
      { department: "dsa", subject: "C++ Fundamentals", tasks: [{ title: "C++ syntax, variables & operators", minutes: 60 }, { title: "Control flow + functions drills", minutes: 60 }] },
      { department: "python", subject: "Python Fundamentals", tasks: [{ title: "Python variables, data types & I/O", minutes: 45 }, { title: "Conditionals & loops exercises", minutes: 45 }] },
      { department: "college", subject: "Electromagnetic Waves", tasks: [{ title: "Semester IV classes + Unit 1 notes", minutes: 60 }] },
      { department: "projects", subject: "Communication", tasks: [{ title: "English speaking practice — 15 min daily log", minutes: 15 }] },
    ],
  },
  {
    month: 2,
    headline: "Signals & Networks",
    objectives:
      "Move into the two highest-weight GATE subjects: Network Theory and Signals & Systems. Start structured coding practice with arrays and collections.",
    learningTargets: "Network Theory: circuit fundamentals, theorems, transients. Signals & Systems: signal/system classification, LTI, convolution.",
    academicTargets: "Semester IV internal exams — revise Units 1–2 of every subject.",
    projectTargets: "ISRO START online training (Moon-related space science topic, announced to start 15 February 2027) — registration, attendance, certificate.",
    milestone: "Finish Network Theory fundamentals + DSA arrays/strings; complete ISRO START registration and training.",
    focus: [
      { department: "gate", subject: "Network Theory", tasks: [{ title: "KCL/KVL, mesh & nodal analysis", minutes: 90 }, { title: "Network theorems problem set", minutes: 60 }] },
      { department: "gate", subject: "Signals and Systems", tasks: [{ title: "Signal classification & elementary signals", minutes: 75 }, { title: "LTI properties, convolution, impulse response", minutes: 90 }] },
      { department: "dsa", subject: "Arrays and Strings", tasks: [{ title: "Two pointers + sliding window drill", minutes: 60 }, { title: "Prefix sum & Kadane's algorithm", minutes: 60 }] },
      { department: "python", subject: "Python Fundamentals", tasks: [{ title: "Lists, tuples, sets, dictionaries", minutes: 60 }] },
      { department: "projects", subject: "ISRO START", tasks: [{ title: "Register for ISRO START 2027 and plan the schedule", minutes: 45, priority: "high" }] },
      { department: "college", subject: "Probability Theory and Stochastic Processes", tasks: [{ title: "Probability axioms & Bayes theorem revision", minutes: 45 }] },
    ],
  },
  {
    month: 3,
    headline: "Devices, Analog & Sorting",
    objectives:
      "Cover Electronic Devices and Analog Circuits, and build algorithmic sorting/searching fluency. Start the AI/ML mathematics track.",
    learningTargets: "Electronic Devices + Analog Circuits. DSA searching/sorting + hashing. AI/ML linear algebra & probability.",
    academicTargets: "Semester IV second internal — target strong internal marks to lift SGPA.",
    projectTargets: "Design (not assemble) the hardware pattern recognition system: pin map, schematic, BOM.",
    milestone: "Complete devices & analog circuit units; solve 20 tracked DSA problems.",
    focus: [
      { department: "gate", subject: "Electronic Devices", tasks: [{ title: "Semiconductor fundamentals & energy bands", minutes: 75 }, { title: "PN junction, diodes, BJT/MOSFET operation", minutes: 90 }] },
      { department: "gate", subject: "Analog Circuits", tasks: [{ title: "Rectifiers, clippers & clampers", minutes: 60 }, { title: "Small-signal analysis of BJT/MOSFET amplifiers", minutes: 90 }] },
      { department: "dsa", subject: "Searching and Sorting", tasks: [{ title: "Binary search variants", minutes: 60 }, { title: "Merge sort & quick sort implementation", minutes: 75 }] },
      { department: "aiml", subject: "Mathematics for AI", tasks: [{ title: "Linear algebra for ML", minutes: 60 }, { title: "Probability & optimisation refresher", minutes: 60 }] },
      { department: "college", subject: "Computer Architecture", tasks: [{ title: "Pipelining & hazards notes", minutes: 60 }] },
      { department: "english", subject: "English & Communication", tasks: [{ title: "Vocabulary + grammar drill", minutes: 20 }] },
    ],
  },
  {
    month: 4,
    headline: "Digital, Control & Semester IV Finish",
    objectives: "Finish Digital Circuits and Control Systems theory, push DSA into recursion and hashing, and close Semester IV coursework.",
    learningTargets: "Digital Circuits + Control Systems. DSA hashing & recursion. AI/ML core machine learning.",
    academicTargets: "Complete all Semester IV assignments, lab records and mini project documentation.",
    projectTargets: "Mini project: Electronic Design Workshop documentation ready for submission.",
    milestone: "Digital Circuits & Control Systems complete; all Semester IV assignments submitted.",
    focus: [
      { department: "gate", subject: "Digital Circuits", tasks: [{ title: "Boolean algebra, K-maps, combinational blocks", minutes: 90 }, { title: "Flip-flops, counters & FSM problems", minutes: 90 }] },
      { department: "gate", subject: "Control Systems", tasks: [{ title: "Transfer functions, block diagrams, signal flow graphs", minutes: 75 }, { title: "Routh-Hurwitz, root locus & Bode plots", minutes: 90 }] },
      { department: "dsa", subject: "Hashing", tasks: [{ title: "Hash maps/sets + frequency counting problems", minutes: 60 }] },
      { department: "dsa", subject: "Recursion", tasks: [{ title: "Recursion + backtracking (subsets, permutations)", minutes: 90 }] },
      { department: "aiml", subject: "Machine Learning", tasks: [{ title: "Regression & classification fundamentals", minutes: 75 }] },
      { department: "college", subject: "Mini Project / Electronic Design Workshop", tasks: [{ title: "Assemble mini project report and demo", minutes: 90 }] },
    ],
  },
  {
    month: 5,
    headline: "Semester IV Exams + Revision Sprint",
    objectives:
      "Prioritise end-semester examinations, then use the remaining bandwidth for a GATE revision sprint of everything covered so far.",
    learningTargets: "Revision round 1 for Engineering Mathematics, Network Theory and Digital Circuits. Python intermediate concepts.",
    academicTargets: "Semester IV end-semester exams — every subject revised with previous-year patterns.",
    projectTargets: "None scheduled — protect exam preparation time.",
    milestone: "Semester IV exams done, SGPA recorded in ASCEND, revision round 1 of 3 GATE subjects complete.",
    focus: [
      { department: "college", subject: "Semester IV End-Semester Exams", tasks: [{ title: "Exam preparation blocks — one subject per 2 days", minutes: 180, priority: "high" }] },
      { department: "gate", subject: "Engineering Mathematics", tasks: [{ title: "Revision round 1 + mixed problem set", minutes: 90 }] },
      { department: "python", subject: "Intermediate Python", tasks: [{ title: "Comprehensions, lambda, exception handling", minutes: 60 }, { title: "File handling, modules, packages", minutes: 60 }] },
      { department: "dsa", subject: "Stacks and Queues", tasks: [{ title: "Monotonic stack & priority queue problems", minutes: 75 }] },
      { department: "english", subject: "English & Communication", tasks: [{ title: "Speaking practice + weekly reflection", minutes: 20 }] },
    ],
  },
  {
    month: 6,
    headline: "Summer Deep Work",
    objectives:
      "Semester break = maximum deep work. Cover Communication Systems and Electromagnetics, tree/graph DSA, and start the hardware project build.",
    learningTargets: "Communication Systems + Electromagnetics. DSA trees and graphs. Machine Learning core topics.",
    academicTargets: "Prepare Semester V material in advance; keep attendance plan ready.",
    projectTargets: "Hardware-Based Pattern Recognition System — assemble and test the circuit; document wiring and code.",
    milestone: "Hardware pattern recognition prototype working; trees and graphs DSA units complete.",
    focus: [
      { department: "gate", subject: "Communication Systems", tasks: [{ title: "AM/FM/PM + sampling & PCM", minutes: 90 }, { title: "Digital modulation, information theory, noise", minutes: 90 }] },
      { department: "gate", subject: "Electromagnetics", tasks: [{ title: "Vector calculus, electrostatics, magnetostatics", minutes: 90 }, { title: "Maxwell's equations & plane waves", minutes: 90 }] },
      { department: "dsa", subject: "Trees", tasks: [{ title: "Tree traversals + BST problems", minutes: 75 }, { title: "Heaps & priority queue problems", minutes: 60 }] },
      { department: "dsa", subject: "Graphs", tasks: [{ title: "BFS/DFS + shortest path problems", minutes: 90 }] },
      { department: "aiml", subject: "Machine Learning", tasks: [{ title: "Clustering, decision trees, random forest", minutes: 75 }, { title: "Model evaluation & feature engineering", minutes: 60 }] },
      { department: "projects", subject: "Hardware-Based Pattern Recognition System", tasks: [{ title: "Breadboard wiring: Arduino Uno, 4 LEDs, buzzer, 3 buttons", minutes: 120, priority: "high" }] },
    ],
  },
  {
    month: 7,
    headline: "Semester V + Deep Learning",
    objectives: "Balance Semester V coursework with a push into deep learning and graph algorithms.",
    learningTargets: "Neural networks, backpropagation, CNN/RNN basics. DSA advanced graph algorithms. Electromagnetics revision.",
    academicTargets: "Semester V classes — record all subjects and syllabus in ASCEND.",
    projectTargets: "Add a software project to the portfolio: Python data analysis mini-project.",
    milestone: "First neural network trained from scratch; Semester V notes up to date.",
    focus: [
      { department: "gate", subject: "Electromagnetics", tasks: [{ title: "Transmission lines, waveguides & antennas revision", minutes: 90 }] },
      { department: "aiml", subject: "Deep Learning", tasks: [{ title: "Neural networks & backpropagation by hand", minutes: 90 }, { title: "CNN and RNN architecture study", minutes: 75 }] },
      { department: "dsa", subject: "Advanced Algorithms", tasks: [{ title: "Greedy patterns", minutes: 60 }, { title: "Advanced graph algorithms", minutes: 90 }] },
      { department: "python", subject: "Advanced Python & Tools", tasks: [{ title: "NumPy & Pandas data analysis", minutes: 75 }, { title: "SQL basics + JSON handling", minutes: 60 }] },
      { department: "college", subject: "Semester V Subjects", tasks: [{ title: "Record Semester V syllabus and plan units", minutes: 45 }] },
    ],
  },
  {
    month: 8,
    headline: "Advanced DSA + Modern AI",
    objectives: "Dynamic programming, modern AI stack (PyTorch, transformers, RAG) and HDL/RTL design practice.",
    learningTargets: "DP memoisation & tabulation. PyTorch, embeddings, LLMs, RAG. Verilog start.",
    academicTargets: "Semester V internal exams — prepare from ASCEND notes.",
    projectTargets: "Start a RAG / AI agent side project with documented evaluation.",
    milestone: "20 DP problems solved; first Verilog module simulated; RAG prototype running.",
    focus: [
      { department: "dsa", subject: "Advanced Algorithms", tasks: [{ title: "Memoisation vs tabulation patterns", minutes: 90 }, { title: "Classic DP problem set", minutes: 90 }] },
      { department: "aiml", subject: "Modern AI", tasks: [{ title: "PyTorch fundamentals + training loop", minutes: 90 }, { title: "Embeddings, vector databases, RAG", minutes: 75 }] },
      { department: "gate", subject: "Digital Circuits", tasks: [{ title: "Revision round 2 + PYQ-style practice", minutes: 90 }] },
      { department: "hardware", subject: "HDL", tasks: [{ title: "Verilog modules & testbench basics", minutes: 90 }] },
      { department: "english", subject: "English & Communication", tasks: [{ title: "Technical communication: explain a project in 3 minutes", minutes: 20 }] },
    ],
  },
  {
    month: 9,
    headline: "Mock Test Cycle Begins",
    objectives: "Start full-length GATE mock tests, apply to internships, and begin the VLSI/ASIC flow study.",
    learningTargets: "Full-length mocks with error analysis. VLSI CMOS & ASIC flow. Transformers & fine-tuning.",
    academicTargets: "Semester V assignments on schedule.",
    projectTargets: "NXP Technical Internship 2027 application — attach CV and project portfolio.",
    milestone: "Two full-length mocks taken and analysed; internship applications submitted.",
    focus: [
      { department: "gate", subject: "Full-Length Mock Tests", tasks: [{ title: "Full mock test (3 hours) + analysis", minutes: 180, priority: "high" }] },
      { department: "gate", subject: "Analog Circuits", tasks: [{ title: "Weak topic repair from mock analysis", minutes: 90 }] },
      { department: "hardware", subject: "VLSI", tasks: [{ title: "CMOS fundamentals & ASIC design flow", minutes: 90 }] },
      { department: "aiml", subject: "Modern AI", tasks: [{ title: "Transformers & fine-tuning practice", minutes: 75 }] },
      { department: "projects", subject: "Internships", tasks: [{ title: "Apply to NXP Technical Internship 2027 (verify details officially)", minutes: 60, priority: "high" }] },
    ],
  },
  {
    month: 10,
    headline: "Weak Area Elimination",
    objectives: "Use analytics to attack the weakest GATE subjects and keep DSA warm with timed practice.",
    learningTargets: "Weak-topic revision from mock analytics. DP and graph mixed practice. GPU/CUDA fundamentals.",
    academicTargets: "Semester V end-semester preparation starts.",
    projectTargets: "Finish hardware project documentation; publish repository.",
    milestone: "Weak topic list reduced by half; hardware project repository documented.",
    focus: [
      { department: "gate", subject: "Signals and Systems", tasks: [{ title: "Weak topic drill: transforms & sampling", minutes: 90 }] },
      { department: "gate", subject: "Control Systems", tasks: [{ title: "Weak topic drill: root locus & Nyquist", minutes: 90 }] },
      { department: "dsa", subject: "Dynamic Programming", tasks: [{ title: "Timed DP contest set", minutes: 90 }] },
      { department: "hardware", subject: "GPU Engineering", tasks: [{ title: "GPU architecture, CUDA basics, memory hierarchy", minutes: 75 }] },
      { department: "projects", subject: "Hardware-Based Pattern Recognition System", tasks: [{ title: "Documentation, wiring diagram and debugging notes", minutes: 90 }] },
    ],
  },
  {
    month: 11,
    headline: "Intensive GATE Revision",
    objectives: "Run revision round 3 across all ten GATE subjects and increase mock test frequency.",
    learningTargets: "Every GATE subject revised; General Aptitude sharpened; formula sheets consolidated.",
    academicTargets: "Semester V end-semester exams balanced with GATE revision.",
    projectTargets: "Hackathon / competition participation (NSM AI for Science, Techfest OptiGuard) if schedules allow.",
    milestone: "All 10 subjects through revision round 3; 4 full-length mocks completed.",
    focus: [
      { department: "gate", subject: "Revision — All Subjects", tasks: [{ title: "Revision round 3 across all 10 subjects", minutes: 120, priority: "high" }, { title: "Full-length mock + mistake log", minutes: 180 }] },
      { department: "gate", subject: "General Aptitude", tasks: [{ title: "Verbal + quantitative aptitude sets", minutes: 45 }] },
      { department: "projects", subject: "Hackathons & Competitions", tasks: [{ title: "NSM India AI for Science Hackathon / OptiGuard prep", minutes: 60 }] },
      { department: "dsa", subject: "Revision", tasks: [{ title: "DSA maintenance: 5 mixed problems per week", minutes: 60 }] },
      { department: "college", subject: "Semester V Exams", tasks: [{ title: "End-semester exam preparation blocks", minutes: 120, priority: "high" }] },
    ],
  },
  {
    month: 12,
    headline: "Final GATE Sprint",
    objectives: "Consolidate, simulate and stabilise: mocks, formula recall, and a calm final revision cycle before GATE 2028.",
    learningTargets: "Full-syllabus revision + PYQ-style practice; revise every weak topic flagged in analytics.",
    academicTargets: "Close Semester V cleanly; record SGPA and update CGPA projections.",
    projectTargets: "Publish portfolio summary; confirm internship/hackathon outcomes.",
    milestone: "Mock scores stable above target; complete readiness checklist before GATE 2028.",
    focus: [
      { department: "gate", subject: "Final Revision", tasks: [{ title: "Syllabus-wide formula & concept recall", minutes: 120, priority: "high" }, { title: "Full-length mock every 5 days", minutes: 180 }] },
      { department: "gate", subject: "Weak Topics", tasks: [{ title: "Fix every topic with confidence below 3", minutes: 90 }] },
      { department: "dsa", subject: "Coding Maintenance", tasks: [{ title: "50 mixed problems across all topics", minutes: 60 }] },
      { department: "projects", subject: "Portfolio", tasks: [{ title: "Portfolio + GitHub cleanup for internship interviews", minutes: 60 }] },
      { department: "english", subject: "Interview Preparation", tasks: [{ title: "Mock interview answers recorded and reviewed", minutes: 30 }] },
    ],
  },
];

export const HABIT_SEEDS: { name: string; icon: string; accent: string; targetPerWeek: number }[] = [
  { name: "Wake up on time", icon: "Sunrise", accent: "#4285FF", targetPerWeek: 6 },
  { name: "GATE preparation", icon: "GraduationCap", accent: "#4285FF", targetPerWeek: 6 },
  { name: "C++ DSA practice", icon: "Binary", accent: "#26D9FF", targetPerWeek: 5 },
  { name: "Python practice", icon: "Terminal", accent: "#8657FF", targetPerWeek: 5 },
  { name: "AI/ML learning", icon: "BrainCircuit", accent: "#C05BFF", targetPerWeek: 4 },
  { name: "College study", icon: "BookOpen", accent: "#4285FF", targetPerWeek: 5 },
  { name: "Technical reading", icon: "Newspaper", accent: "#26D9FF", targetPerWeek: 4 },
  { name: "Exercise", icon: "Dumbbell", accent: "#26D9FF", targetPerWeek: 4 },
  { name: "English practice", icon: "Mic", accent: "#C05BFF", targetPerWeek: 5 },
  { name: "Daily revision", icon: "Repeat", accent: "#8657FF", targetPerWeek: 6 },
  { name: "Journal writing", icon: "PenLine", accent: "#4285FF", targetPerWeek: 5 },
];

export const PROJECT_SEEDS: {
  name: string;
  objective: string;
  description: string;
  category: string;
  department: string;
  techStack: string;
  components: string;
  status: string;
  stages: { name: string; done: boolean }[];
}[] = [
  {
    name: "Hardware-Based Pattern Recognition System",
    objective:
      "Recognise simple user-defined patterns using push-button input and respond with LED and buzzer output, built entirely on an Arduino Uno.",
    description:
      "A hardware pattern recognition system built from a documented component kit. Three push buttons capture an input sequence, the microcontroller matches it against a stored pattern, and four LEDs plus a buzzer signal match or mismatch. Progress is not marked complete until the user confirms the build and testing.",
    category: "hardware",
    department: "hardware",
    techStack: "Arduino C/C++, digital I/O, debouncing logic, breadboard prototyping",
    components:
      "Arduino Uno R3 compatible board; small breadboard; 4 × 220Ω resistors; 4 different-colour LEDs; buzzer; 3 push buttons; jumper wires",
    status: "planning",
    stages: [
      { name: "Component inventory & pin map", done: false },
      { name: "Schematic + breadboard layout", done: false },
      { name: "Button debouncing & input capture code", done: false },
      { name: "Pattern storage & matching logic", done: false },
      { name: "LED + buzzer output sequences", done: false },
      { name: "Testing, debugging notes & documentation", done: false },
    ],
  },
  {
    name: "Multilevel Password Lock",
    objective: "Design a multi-stage password lock with a keypad and feedback states.",
    description: "Explored project idea. Two or more verification levels (PIN + pattern) with lockout and status indication.",
    category: "hardware",
    department: "hardware",
    techStack: "Embedded C, keypad matrix scanning, FSM design",
    components: "Microcontroller, 4×4 matrix keypad, relay/servo, status LEDs, buzzer",
    status: "idea",
    stages: [
      { name: "State machine design", done: false },
      { name: "Keypad scanning code", done: false },
      { name: "Lockout & feedback logic", done: false },
      { name: "Prototype & test", done: false },
    ],
  },
  {
    name: "Digital Memory Game",
    objective: "Build a sequence-memory game that gets progressively harder.",
    description: "Explored project idea. LEDs or a display present a sequence; the player repeats it with buttons while the sequence length grows.",
    category: "hardware",
    department: "hardware",
    techStack: "Embedded C, arrays, timers, PWM",
    components: "Microcontroller, LEDs, push buttons, buzzer, display module",
    status: "idea",
    stages: [
      { name: "Game logic & sequence generator", done: false },
      { name: "Input handling", done: false },
      { name: "Level progression & scoring", done: false },
      { name: "Enclosure & final test", done: false },
    ],
  },
  {
    name: "Digital Temperature Monitoring System",
    objective: "Continuously measure and display temperature with threshold alerts.",
    description: "Explored project idea. A digital temperature sensor streams readings to a microcontroller that shows values and triggers an alert beyond a threshold.",
    category: "hardware",
    department: "hardware",
    techStack: "Embedded C, sensor interfacing, ADC, serial monitor",
    components: "Microcontroller, temperature sensor, display (LCD/OLED), buzzer, resistors, jumper wires",
    status: "idea",
    stages: [
      { name: "Sensor interfacing & readings", done: false },
      { name: "Calibration", done: false },
      { name: "Threshold alert logic", done: false },
      { name: "Display + logging", done: false },
    ],
  },
];

export const OPPORTUNITY_SEEDS: {
  organization: string;
  title: string;
  category: string;
  role: string;
  eligibility: string;
  skills: string;
  url: string;
  prepNotes: string;
  status: string;
}[] = [
  {
    organization: "NXP Semiconductors",
    title: "NXP Technical Internship 2027",
    category: "internship",
    role: "Technical Intern",
    eligibility: "Verify current eligibility on the official NXP careers page — not assumed here.",
    skills: "Embedded systems, C/C++, microcontrollers, digital electronics, debugging",
    url: "https://www.nxp.com/careers",
    prepNotes:
      "Application record kept for tracking. Deadline, eligibility and selection criteria are unverified and must be confirmed from the official NXP careers portal before applying.",
    status: "tracking",
  },
  {
    organization: "India Semiconductor Mission / IndiaAI",
    title: "NSM India AI for Science Hackathon 2027",
    category: "hackathon",
    role: "Participant",
    eligibility: "Verify on the official IndiaAI / NSM portal.",
    skills: "Python, machine learning, scientific computing, teamwork",
    url: "https://indiaai.gov.in/",
    prepNotes: "Interest recorded in Project 2 of the hackathon. Prepare Python + ML fundamentals and a reproducible notebook workflow.",
    status: "tracking",
  },
  {
    organization: "Techfest",
    title: "Techfest OptiGuard Competition",
    category: "competition",
    role: "Individual participant",
    eligibility: "Verify on the official Techfest portal.",
    skills: "Python basics, optimisation thinking, problem solving",
    url: "https://techfest.org/",
    prepNotes: "Individual participation. Python basics are the current preparation focus; interested in all three stated objectives of the competition.",
    status: "tracking",
  },
  {
    organization: "ISRO",
    title: "ISRO START 2027",
    category: "research",
    role: "Online training participant",
    eligibility: "Verify on the official ISRO START portal.",
    skills: "Space science basics, physics, consistent participation",
    url: "https://www.isro.gov.in/",
    prepNotes:
      "Known record: online training associated with a Moon-related space science topic, announced to start 15 February 2027. Goal: complete the programme — registration, preparation and certificate. Dates and details must be re-verified from official ISRO sources.",
    status: "tracking",
  },
];

export const ACADEMIC_EVENT_SEEDS: {
  title: string;
  kind: string;
  subject: string;
  dayOfWeek: string;
  time: string;
  notes: string;
}[] = [
  { title: "Electromagnetic Waves", kind: "class", subject: "Electromagnetic Waves", dayOfWeek: "Monday", time: "09:00", notes: "Semester IV weekly slot — edit to match your actual timetable." },
  { title: "Computer Architecture", kind: "class", subject: "Computer Architecture", dayOfWeek: "Monday", time: "11:00", notes: "Semester IV weekly slot — edit to match your actual timetable." },
  { title: "Probability Theory & Stochastic Processes", kind: "class", subject: "Probability Theory and Stochastic Processes", dayOfWeek: "Tuesday", time: "09:00", notes: "Semester IV weekly slot." },
  { title: "Engineering Mechanics", kind: "class", subject: "Engineering Mechanics", dayOfWeek: "Tuesday", time: "11:00", notes: "Semester IV weekly slot." },
  { title: "Biology", kind: "class", subject: "Biology", dayOfWeek: "Wednesday", time: "09:00", notes: "Semester IV weekly slot." },
  { title: "Soft Skills & Interpersonal Communication", kind: "class", subject: "Soft Skills and Interpersonal Communication", dayOfWeek: "Wednesday", time: "11:00", notes: "Semester IV weekly slot." },
  { title: "Mini Project / Electronic Design Workshop", kind: "practical", subject: "Mini Project / Electronic Design Workshop", dayOfWeek: "Thursday", time: "14:00", notes: "Lab / workshop slot." },
];

export const QUESTION_SEEDS: {
  category: string;
  subject: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: string;
  marks: number;
  origin: string;
  source: string;
}[] = [
  {
    category: "Digital Electronics",
    subject: "Digital Circuits",
    topic: "Number Systems",
    question: "How many distinct values can be represented with 8 bits in two's complement signed representation?",
    options: ["128", "255", "256", "512"],
    correctIndex: 2,
    explanation: "n bits always encode 2^n distinct patterns: 256. Two's complement only changes the meaning of those patterns (−128…127), not their count.",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Digital Electronics",
    subject: "Digital Circuits",
    topic: "Karnaugh Maps",
    question: "A 4-variable Boolean function has minterms at 0, 1, 2, 3, 8, 9, 10, 11. What is the minimal SOP form?",
    options: ["B̄", "Ā", "B̄ + A", "A + B"],
    correctIndex: 0,
    explanation: "Minterms 0–3 and 8–11 cover rows where B = 0, so the function reduces to B̄.",
    difficulty: "medium",
    marks: 2,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Network Theory",
    subject: "Network Theory",
    topic: "Network Theorems",
    question: "The maximum power transfer theorem for a resistive load states that maximum power is delivered when:",
    options: ["R_L = 0", "R_L = R_Th", "R_L = 2R_Th", "R_L → ∞"],
    correctIndex: 1,
    explanation: "Load power P = V²R_L/(R_Th+R_L)² is maximised at R_L = R_Th, giving P_max = V_Th²/(4R_Th).",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Network Theory",
    subject: "Network Theory",
    topic: "Resonance",
    question: "In a series RLC circuit at resonance, which statement is true?",
    options: [
      "Impedance is minimum and purely resistive",
      "Impedance is maximum and inductive",
      "Current is minimum",
      "Power factor is zero",
    ],
    correctIndex: 0,
    explanation: "At resonance X_L = X_C cancels, so Z = R (minimum) and current is maximum with unity power factor.",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Signals and Systems",
    subject: "Signals and Systems",
    topic: "Convolution",
    question: "The unit step response of an LTI system is the integral of its impulse response because:",
    options: [
      "Convolution with a step integrates the impulse response",
      "Impulse response is always zero",
      "Systems are memoryless",
      "The step is an eigenfunction",
    ],
    correctIndex: 0,
    explanation: "y(t) = h(t) * u(t) = ∫_{−∞}^{t} h(τ) dτ.",
    difficulty: "medium",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Signals and Systems",
    subject: "Signals and Systems",
    topic: "Sampling Theorem",
    question: "A band-limited signal with maximum frequency 4 kHz is sampled at 10 kHz. The guard band (in kHz) available is:",
    options: ["1", "2", "4", "6"],
    correctIndex: 1,
    explanation: "Nyquist rate is 8 kHz; 10 kHz − 8 kHz = 2 kHz of guard band.",
    difficulty: "medium",
    marks: 2,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Engineering Mathematics",
    subject: "Engineering Mathematics",
    topic: "Linear Algebra",
    question: "A 3×3 matrix has eigenvalues 1, 2, 3. Its determinant is:",
    options: ["6", "5", "11", "0"],
    correctIndex: 0,
    explanation: "The determinant equals the product of eigenvalues: 1×2×3 = 6.",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Engineering Mathematics",
    subject: "Engineering Mathematics",
    topic: "Probability and Statistics",
    question: "For a fair coin tossed 3 times, the probability of at least two heads is:",
    options: ["1/8", "1/4", "1/2", "3/4"],
    correctIndex: 2,
    explanation: "P(≥2 heads) = (C(3,2)+C(3,3))/2³ = 4/8 = 1/2.",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Analog Circuits",
    subject: "Analog Circuits",
    topic: "Operational Amplifiers",
    question: "An ideal op-amp in a negative-feedback configuration has:",
    options: ["Infinite input impedance and zero output impedance", "Zero gain", "Infinite output impedance", "No virtual short"],
    correctIndex: 0,
    explanation: "Ideal op-amp: infinite input impedance, zero output impedance, infinite open-loop gain, and a virtual short across inputs under negative feedback.",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Control Systems",
    subject: "Control Systems",
    topic: "Stability",
    question: "A second-order system with characteristic equation s² + 2s + (2 + K) = 0 is stable for:",
    options: ["K > −2", "K > 0", "K < 2", "All K"],
    correctIndex: 0,
    explanation: "Routh-Hurwitz requires all coefficients positive: 2 + K > 0, i.e. K > −2.",
    difficulty: "medium",
    marks: 2,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Electronic Devices",
    subject: "Electronic Devices",
    topic: "MOSFET",
    question: "In an n-channel enhancement MOSFET in saturation, the drain current depends on:",
    options: ["V_GS only", "(V_GS − V_th)²", "V_DS linearly", "Temperature only"],
    correctIndex: 1,
    explanation: "Square-law model: I_D = (k/2)(V_GS − V_th)²(1 + λV_DS) ≈ proportional to overdrive squared.",
    difficulty: "medium",
    marks: 2,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Communication Systems",
    subject: "Communication Systems",
    topic: "Digital Modulation",
    question: "Which modulation scheme carries information in both amplitude and phase?",
    options: ["ASK", "BFSK", "QPSK", "16-QAM"],
    correctIndex: 3,
    explanation: "16-QAM combines amplitude and phase shifts — 16 constellation points from 4 amplitudes × 4 phases.",
    difficulty: "medium",
    marks: 2,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Electromagnetics",
    subject: "Electromagnetics",
    topic: "Transmission Lines",
    question: "A lossless transmission line with characteristic impedance 50 Ω is terminated in 50 Ω. The reflection coefficient is:",
    options: ["0", "1", "−1", "0.5"],
    correctIndex: 0,
    explanation: "Γ = (Z_L − Z_0)/(Z_L + Z_0) = 0 for a matched load.",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Computer Architecture",
    subject: "Computer Architecture",
    topic: "Memory Hierarchy",
    question: "Which cache write policy writes to both cache and main memory on every write?",
    options: ["Write-back", "Write-through", "Write-allocate", "Write-once"],
    correctIndex: 1,
    explanation: "Write-through updates cache and memory together; write-back defers memory writes until eviction.",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Programming",
    subject: "C++ Fundamentals",
    topic: "Pointers",
    question: "What is the time complexity of `std::map::find` in C++ (std::map, not unordered_map)?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correctIndex: 1,
    explanation: "std::map is a balanced binary search tree, so lookup is O(log n).",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "DSA",
    subject: "Searching and Sorting",
    topic: "Binary Search",
    question: "Binary search on a sorted array of 1024 elements requires at most how many comparisons?",
    options: ["9", "10", "11", "1024"],
    correctIndex: 2,
    explanation: "log2(1024) = 10, and worst case needs one extra comparison: 11.",
    difficulty: "medium",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "Python",
    subject: "Python Fundamentals",
    topic: "Lists",
    question: "What does `[1, 2, 3] * 2` evaluate to in Python?",
    options: ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "TypeError", "[1, 2, 3]"],
    correctIndex: 1,
    explanation: "Sequence repetition repeats the list's elements, giving [1, 2, 3, 1, 2, 3].",
    difficulty: "easy",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
  {
    category: "AI/ML",
    subject: "Machine Learning",
    topic: "Model Evaluation",
    question: "A model has 99% accuracy on a dataset where 99% of samples belong to one class. This indicates:",
    options: ["Excellent generalisation", "Class imbalance making accuracy misleading", "Overfitting is impossible", "Perfect precision"],
    correctIndex: 1,
    explanation: "With severe class imbalance, accuracy hides poor minority-class performance; use precision, recall or F1.",
    difficulty: "medium",
    marks: 1,
    origin: "ai",
    source: "ASCEND starter set — generated practice, not an official GATE question",
  },
];
