// ===========================
// NLTSDP Shared Data Store
// ===========================

const NLTSDP = {
    // ---- Lab Data (All Branches, All Years) ----
    labs: {
        CSE: {
            year1: [
                {
                    id: 'cse-y1-1', name: 'Basic Programming Lab (C/C++)', icon: '💻', semester: 1, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['Variables & data types', 'Simple loops', 'Basic functions', '1D arrays', 'If-else conditions'], duration: 15, skills: 'Programming fundamentals' },
                        medium: { topics: ['Recursion', 'Multi-dimensional arrays', 'Pointers', 'String manipulation', 'Structures'], duration: 20, skills: 'Intermediate programming' },
                        hard: { topics: ['Linked Lists intro', 'Complex pointer ops', 'Dynamic memory', 'Function pointers', 'File handling'], duration: 25, skills: 'Advanced programming' }
                    }, prerequisites: 'None', tags: ['C', 'C++', 'Programming']
                },
                {
                    id: 'cse-y1-2', name: 'Web Development Basics', icon: '🌐', semester: 2, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['HTML structure', 'CSS styling', 'Responsive design', 'Forms'], duration: 12, skills: 'Front-end fundamentals' },
                        medium: { topics: ['JavaScript events', 'Form validation', 'DOM manipulation', 'Flexbox/Grid'], duration: 18, skills: 'Client-side scripting' },
                        hard: { topics: ['Closures & callbacks', 'AJAX', 'localStorage/sessionStorage', 'API consumption'], duration: 22, skills: 'Advanced front-end' }
                    }, prerequisites: 'Basic Programming Lab', tags: ['HTML', 'CSS', 'JavaScript']
                },
                {
                    id: 'cse-y1-3', name: 'Database Fundamentals', icon: '🗄️', semester: 2, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['SQL SELECT', 'INSERT operations', 'WHERE clauses', 'Sorting'], duration: 12, skills: 'Database basics' },
                        medium: { topics: ['JOINs', 'Subqueries', 'Aggregate functions', 'GROUP BY'], duration: 16, skills: 'Intermediate SQL' },
                        hard: { topics: ['Normalization', 'Transactions & ACID', 'Indexing', 'Query optimization', 'Views & procedures'], duration: 20, skills: 'Advanced database design' }
                    }, prerequisites: 'None', tags: ['SQL', 'MySQL', 'Database']
                }
            ],
            year2: [
                {
                    id: 'cse-y2-1', name: 'Data Structures Lab', icon: '🌲', semester: 3, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['Stacks', 'Queues', 'Basic trees', 'Tree traversals'], duration: 16, skills: 'Basic data structures' },
                        medium: { topics: ['BST', 'AVL trees', 'Hash tables', 'Graph representations'], duration: 20, skills: 'Intermediate data structures' },
                        hard: { topics: ['Red-black trees', 'B-trees', 'Graph algorithms (DFS,BFS,Dijkstra)', 'Advanced sorting'], duration: 24, skills: 'Advanced data structures' }
                    }, prerequisites: 'Basic Programming Lab', tags: ['DSA', 'Algorithms', 'C++']
                },
                {
                    id: 'cse-y2-2', name: 'Object-Oriented Programming', icon: '⚙️', semester: 3, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['Classes & objects', 'Inheritance', 'Method overloading', 'Constructors'], duration: 15, skills: 'OOP basics' },
                        medium: { topics: ['Polymorphism', 'Abstract classes', 'Encapsulation', 'Exception handling'], duration: 19, skills: 'Intermediate OOP' },
                        hard: { topics: ['Design patterns', 'Advanced polymorphism', 'Composition vs inheritance', 'SOLID principles'], duration: 22, skills: 'Advanced OOP' }
                    }, prerequisites: 'Basic Programming Lab', tags: ['Java', 'Python', 'OOP']
                },
                {
                    id: 'cse-y2-3', name: 'Computer Networks Lab', icon: '📡', semester: 4, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['OSI model', 'Packet analysis (Wireshark)', 'IP addressing', 'Routing basics'], duration: 14, skills: 'Network fundamentals' },
                        medium: { topics: ['Socket programming', 'HTTP protocol', 'DNS & DHCP', 'Network security basics'], duration: 18, skills: 'Network programming' },
                        hard: { topics: ['Cisco Packet Tracer', 'Routing algorithms', 'Firewall concepts', 'VPN & encryption'], duration: 22, skills: 'Advanced networking' }
                    }, prerequisites: 'None', tags: ['Networking', 'TCP/IP', 'Protocols']
                }
            ],
            year3: [
                {
                    id: 'cse-y3-1', name: 'Database Management Systems', icon: '🗃️', semester: 5, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['CRUD operations', 'Query optimization basics', 'DB design', 'Normalization intro'], duration: 14, skills: 'Database fundamentals' },
                        medium: { topics: ['Complex queries', 'Stored procedures', 'Transactions', 'Index optimization'], duration: 18, skills: 'Intermediate database' },
                        hard: { topics: ['Performance tuning', 'Backup & recovery', 'DB security', 'Replication'], duration: 22, skills: 'Advanced DB administration' }
                    }, prerequisites: 'Database Fundamentals', tags: ['SQL', 'Database', 'Oracle']
                },
                {
                    id: 'cse-y3-2', name: 'Web Applications Development', icon: '🚀', semester: 5, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['Static sites', 'Form handling', 'Basic validation'], duration: 13, skills: 'Web development basics' },
                        medium: { topics: ['MVC framework', 'Template engines', 'DB integration', 'Sessions'], duration: 18, skills: 'Web framework development' },
                        hard: { topics: ['REST APIs', 'Auth & authorization', 'Deployment', 'Performance optimization'], duration: 22, skills: 'Full-stack development' }
                    }, prerequisites: 'Web Development Basics', tags: ['Django', 'React', 'Full-Stack']
                },
                {
                    id: 'cse-y3-3', name: 'Software Testing Lab', icon: '🧪', semester: 6, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['Test case design', 'Manual testing', 'Bug reporting', 'Testing types'], duration: 12, skills: 'Testing fundamentals' },
                        medium: { topics: ['Selenium automation', 'Test frameworks', 'JUnit & TestNG', 'Regression testing'], duration: 16, skills: 'Test automation' },
                        hard: { topics: ['Performance testing', 'Load testing', 'CI/CD pipeline', 'Coverage analysis'], duration: 20, skills: 'Advanced testing' }
                    }, prerequisites: 'OOP Lab', tags: ['Testing', 'Selenium', 'QA']
                }
            ],
            year4: [
                {
                    id: 'cse-y4-1', name: 'Cloud Computing Lab', icon: '☁️', semester: 7, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['Cloud fundamentals', 'AWS/Azure setup', 'VM creation', 'Storage services'], duration: 13, skills: 'Cloud basics' },
                        medium: { topics: ['Docker containers', 'Kubernetes basics', 'Serverless (Lambda)', 'Cloud databases'], duration: 17, skills: 'Container orchestration' },
                        hard: { topics: ['Microservices design', 'CI/CD cloud tools', 'Cost optimization', 'Advanced cloud security'], duration: 21, skills: 'Cloud architecture' }
                    }, prerequisites: 'Computer Networks', tags: ['AWS', 'Docker', 'Kubernetes']
                },
                {
                    id: 'cse-y4-2', name: 'Machine Learning Lab', icon: '🤖', semester: 7, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['Data preprocessing', 'EDA', 'Linear regression', 'Train-test split'], duration: 14, skills: 'ML basics' },
                        medium: { topics: ['Supervised learning', 'Unsupervised learning', 'Feature engineering', 'Model evaluation'], duration: 18, skills: 'Intermediate ML' },
                        hard: { topics: ['Deep learning (CNN,RNN)', 'Transformers & GANs', 'Transfer learning', 'ML deployment'], duration: 22, skills: 'Advanced ML/DL' }
                    }, prerequisites: 'Database Fundamentals', tags: ['Python', 'TensorFlow', 'AI/ML']
                },
                {
                    id: 'cse-y4-3', name: 'Cybersecurity Lab', icon: '🔒', semester: 8, branch: 'CSE/IT',
                    modes: {
                        easy: { topics: ['Network security', 'Firewall config', 'Encryption basics', 'Password security'], duration: 12, skills: 'Security basics' },
                        medium: { topics: ['Penetration testing', 'Vulnerability scanning', 'IDS', 'Secure coding'], duration: 16, skills: 'Security testing' },
                        hard: { topics: ['Advanced pentesting', 'Zero-day research', 'Incident response', 'Cryptographic protocols'], duration: 20, skills: 'Advanced security' }
                    }, prerequisites: 'Computer Networks', tags: ['Security', 'Ethical Hacking', 'Cryptography']
                }
            ]
        },
        ECE: {
            year1: [
                {
                    id: 'ece-y1-1', name: 'Digital Logic Design', icon: '⚡', semester: 1, branch: 'ECE',
                    modes: {
                        easy: { topics: ['Basic logic gates', 'Truth tables', 'Boolean algebra', 'Combinational circuits'], duration: 14, skills: 'Digital fundamentals' },
                        medium: { topics: ['MUX/DEMUX', 'Encoders/Decoders', 'Adders/Subtractors', 'Comparators'], duration: 18, skills: 'Digital circuits' },
                        hard: { topics: ['Finite state machines', 'Flip-flops & latches', 'Sequential circuits', 'Counter design'], duration: 22, skills: 'Advanced digital design' }
                    }, prerequisites: 'None', tags: ['Digital Logic', 'Verilog', 'Electronics']
                },
                {
                    id: 'ece-y1-2', name: 'Circuit Analysis Lab', icon: '🔌', semester: 2, branch: 'ECE',
                    modes: {
                        easy: { topics: ["Ohm's Law", "KVL/KCL", 'Series/parallel circuits', 'Power calculations'], duration: 13, skills: 'Circuit basics' },
                        medium: { topics: ["Thevenin's theorem", "Norton's theorem", 'Superposition principle', 'Network analysis'], duration: 17, skills: 'Network theory' },
                        hard: { topics: ['AC circuit analysis', 'Frequency response', 'Resonance circuits', 'Impedance calculations'], duration: 21, skills: 'Advanced circuit analysis' }
                    }, prerequisites: 'None', tags: ['Circuits', 'KVL/KCL', 'Electronics']
                }
            ],
            year2: [
                {
                    id: 'ece-y2-1', name: 'Microcontroller Lab', icon: '🔬', semester: 3, branch: 'ECE',
                    modes: {
                        easy: { topics: ['GPIO configuration', 'LED control', 'Button input', 'Serial communication'], duration: 14, skills: 'Microcontroller basics' },
                        medium: { topics: ['Timer/PWM', 'Interrupt handling', 'ADC', 'UART communication'], duration: 18, skills: 'Intermediate microcontroller' },
                        hard: { topics: ['SPI & I2C protocols', 'Sensor interfacing', 'RTOS', 'Advanced comms'], duration: 22, skills: 'Advanced microcontroller' }
                    }, prerequisites: 'Digital Logic Design', tags: ['Microcontroller', 'Arduino', 'Embedded']
                },
                {
                    id: 'ece-y2-2', name: 'Signal Processing Lab', icon: '📊', semester: 4, branch: 'ECE',
                    modes: {
                        easy: { topics: ['Signal generation', 'Waveform analysis', 'Frequency domain basics'], duration: 13, skills: 'Signal basics' },
                        medium: { topics: ['Fourier analysis & FFT', 'Digital filters (FIR,IIR)', 'Frequency response'], duration: 17, skills: 'Intermediate signal processing' },
                        hard: { topics: ['DSP hardware implementation', 'Adaptive filters', 'Signal compression', 'Advanced filter design'], duration: 21, skills: 'Advanced signal processing' }
                    }, prerequisites: 'Circuit Analysis', tags: ['DSP', 'MATLAB', 'Signals']
                }
            ],
            year3: [
                {
                    id: 'ece-y3-1', name: 'VLSI Design Lab', icon: '🖥️', semester: 5, branch: 'ECE',
                    modes: {
                        easy: { topics: ['Verilog basics', 'Combinational logic', 'Simulation & testing', 'Gate level modeling'], duration: 14, skills: 'VLSI basics' },
                        medium: { topics: ['Sequential logic', 'FSM design', 'Memory design', 'Behavioral modeling'], duration: 18, skills: 'VLSI design' },
                        hard: { topics: ['Synthesis & optimization', 'Timing analysis', 'Place & route', 'Power optimization'], duration: 22, skills: 'Advanced VLSI' }
                    }, prerequisites: 'Digital Logic Design', tags: ['VLSI', 'Verilog', 'FPGA']
                },
                {
                    id: 'ece-y3-2', name: 'Embedded Systems Lab', icon: '💡', semester: 6, branch: 'ECE',
                    modes: {
                        easy: { topics: ['ARM programming', 'Embedded C', 'HAL', 'GPIO & basic I/O'], duration: 14, skills: 'Embedded basics' },
                        medium: { topics: ['RTOS', 'Task scheduling', 'Interrupt handling', 'Device drivers'], duration: 18, skills: 'RTOS programming' },
                        hard: { topics: ['IoT integration', 'WiFi/Bluetooth/Zigbee', 'Cloud connectivity', 'Embedded security'], duration: 22, skills: 'IoT development' }
                    }, prerequisites: 'Microcontroller Lab', tags: ['Embedded', 'IoT', 'ARM']
                }
            ],
            year4: [
                {
                    id: 'ece-y4-1', name: 'Communication Systems Lab', icon: '📡', semester: 7, branch: 'ECE',
                    modes: {
                        easy: { topics: ['AM/FM/PM modulation', 'Signal demodulation', 'Bandwidth concepts', 'Noise analysis'], duration: 13, skills: 'Communication basics' },
                        medium: { topics: ['BASK/BFSK/BPSK', 'Error control coding', 'Equalization', 'Channel modeling'], duration: 17, skills: 'Digital communication' },
                        hard: { topics: ['QAM/OFDM', 'Convolutional/Turbo codes', 'Cognitive radio', 'Wireless design'], duration: 21, skills: 'Advanced communication' }
                    }, prerequisites: 'Signal Processing', tags: ['Communication', 'RF', 'Wireless']
                },
                {
                    id: 'ece-y4-2', name: 'Power Electronics Lab', icon: '⚡', semester: 8, branch: 'ECE',
                    modes: {
                        easy: { topics: ['Power semiconductors', 'Basic converters', 'Gate drive circuits', 'Thermal management'], duration: 13, skills: 'Power electronics basics' },
                        medium: { topics: ['Buck/Boost converters', 'AC-DC converters', 'Inverters', 'PWM control'], duration: 17, skills: 'Converter design' },
                        hard: { topics: ['Advanced converter topologies', 'Grid-tied inverters', 'High-frequency switching', 'System integration'], duration: 21, skills: 'Advanced power electronics' }
                    }, prerequisites: 'Circuit Analysis', tags: ['Power Electronics', 'MOSFET', 'Converters']
                }
            ]
        },
        ME: {
            year1: [
                {
                    id: 'me-y1-1', name: 'Engineering Drawing Lab', icon: '📐', semester: 1, branch: 'ME',
                    modes: {
                        easy: { topics: ['Orthographic projections', 'Basic line types', 'Dimensioning basics'], duration: 15, skills: 'Drawing fundamentals' },
                        medium: { topics: ['Isometric projections', 'Sectional views', 'Auxiliary views'], duration: 18, skills: 'Intermediate drafting' },
                        hard: { topics: ['Assembly drawings', 'GD&T', 'Technical drawings from 3D models'], duration: 22, skills: 'Professional drawing' }
                    }, prerequisites: 'None', tags: ['AutoCAD', 'Drawing', 'Engineering Design']
                },
                {
                    id: 'me-y1-2', name: 'Mechanics Lab', icon: '⚙️', semester: 2, branch: 'ME',
                    modes: {
                        easy: { topics: ['Force analysis', 'Equilibrium', 'Free body diagrams', 'Stress/strain basics'], duration: 14, skills: 'Mechanics fundamentals' },
                        medium: { topics: ["Elasticity & Hooke's Law", 'Mechanical properties', 'Tensile/compression testing'], duration: 18, skills: 'Materials mechanics' },
                        hard: { topics: ['Torsion & twisting', 'Bending moments & shear forces', 'Beam deflection'], duration: 20, skills: 'Advanced mechanics' }
                    }, prerequisites: 'None', tags: ['Mechanics', 'Materials', 'Structural']
                }
            ],
            year2: [
                {
                    id: 'me-y2-1', name: 'Thermodynamics Lab', icon: '🌡️', semester: 3, branch: 'ME',
                    modes: {
                        easy: { topics: ['Heat transfer modes', 'Temperature measurements', 'Thermal properties', 'Energy conservation'], duration: 13, skills: 'Thermodynamics basics' },
                        medium: { topics: ['Thermodynamic cycles', 'Engine efficiency', 'Refrigeration cycles', 'Entropy'], duration: 17, skills: 'Intermediate thermodynamics' },
                        hard: { topics: ['Advanced cycles', 'Exergy analysis', 'Combustion', 'Power plant simulations'], duration: 21, skills: 'Advanced thermodynamics' }
                    }, prerequisites: 'Mechanics Lab', tags: ['Thermodynamics', 'Heat Transfer', 'Cycles']
                },
                {
                    id: 'me-y2-2', name: 'Fluid Mechanics Lab', icon: '💧', semester: 4, branch: 'ME',
                    modes: {
                        easy: { topics: ['Flow visualization', 'Pressure measurement', "Bernoulli's equation", 'Fluid properties'], duration: 14, skills: 'Fluid basics' },
                        medium: { topics: ['Pipe flow analysis', 'Pump characteristics', 'Flow rate', 'Friction factor'], duration: 18, skills: 'Intermediate fluid mechanics' },
                        hard: { topics: ['Boundary layer analysis', 'Drag & lift', 'Turbulent flow', 'CFD basics'], duration: 22, skills: 'Advanced fluid mechanics' }
                    }, prerequisites: 'Thermodynamics', tags: ['Fluid Mechanics', 'CFD', 'Hydraulics']
                }
            ],
            year3: [
                {
                    id: 'me-y3-1', name: 'Heat Transfer Lab', icon: '🔥', semester: 5, branch: 'ME',
                    modes: {
                        easy: { topics: ["Conduction & Fourier's law", 'Convection', 'Radiation basics', 'Thermal conductivity'], duration: 13, skills: 'Heat transfer basics' },
                        medium: { topics: ['Transient heat transfer', 'Heat exchanger analysis', 'Fins', 'Mass transfer'], duration: 17, skills: 'Intermediate heat transfer' },
                        hard: { topics: ['Combined mode analysis', 'CFD simulations', 'Advanced heat exchanger design', 'Optimization'], duration: 21, skills: 'Advanced heat transfer' }
                    }, prerequisites: 'Thermodynamics', tags: ['Heat Transfer', 'CFD', 'Thermodynamics']
                },
                {
                    id: 'me-y3-2', name: 'Manufacturing Technology Lab', icon: '🏭', semester: 6, branch: 'ME',
                    modes: {
                        easy: { topics: ['Machine tool operations', 'Cutting tool geometry', 'Tool materials', 'Machining basics'], duration: 14, skills: 'Machining basics' },
                        medium: { topics: ['CNC programming (G-code)', 'CNC operation', 'Design for manufacturability', 'QC'], duration: 18, skills: 'CNC technology' },
                        hard: { topics: ['Advanced CNC', 'Process optimization', 'Automation & robotics', 'CAM software'], duration: 22, skills: 'Advanced manufacturing' }
                    }, prerequisites: 'Engineering Drawing', tags: ['CNC', 'Manufacturing', 'CAM']
                }
            ],
            year4: [
                {
                    id: 'me-y4-1', name: 'Vibration & Control Lab', icon: '📉', semester: 7, branch: 'ME',
                    modes: {
                        easy: { topics: ['Free vibration analysis', 'SDOF systems', 'Damping concepts', 'Natural frequency'], duration: 13, skills: 'Vibration basics' },
                        medium: { topics: ['Forced vibration', 'Resonance & beating', 'MDOF systems', 'Vibration isolation'], duration: 17, skills: 'Vibration analysis' },
                        hard: { topics: ['Control system design', 'Stability analysis (Routh-Hurwitz)', 'PID tuning', 'Advanced control'], duration: 21, skills: 'Advanced control' }
                    }, prerequisites: 'Thermodynamics', tags: ['Vibration', 'Control Systems', 'PID']
                },
                {
                    id: 'me-y4-2', name: 'CAD/CAM Lab', icon: '🖥️', semester: 8, branch: 'ME',
                    modes: {
                        easy: { topics: ['3D modeling (SolidWorks)', 'Part design', 'Assembly creation', 'Rendering'], duration: 14, skills: 'CAD basics' },
                        medium: { topics: ['Assembly & motion simulation', 'Sheet metal design', 'Surface modeling', 'CAM intro'], duration: 18, skills: 'Advanced CAD' },
                        hard: { topics: ['CNC programming from CAD', 'Simulation & verification', 'Optimization', 'Multi-axis machining'], duration: 22, skills: 'CAD/CAM integration' }
                    }, prerequisites: 'Engineering Drawing', tags: ['SolidWorks', 'CAD/CAM', '3D Modeling']
                }
            ]
        },
        PHARMA: {
            year1: [
                {
                    id: 'ph-y1-1', name: 'Pharmaceutical Chemistry Lab-I', icon: '⚗️', semester: 1, branch: 'Pharmacy',
                    modes: {
                        easy: { topics: ['Basic organic reactions', 'Chemical synthesis', 'Reaction mechanisms', 'Safety procedures'], duration: 15, skills: 'Chemistry basics' },
                        medium: { topics: ['Organic synthesis', 'Characterization', 'Purification (crystallization, distillation)'], duration: 18, skills: 'Synthetic chemistry' },
                        hard: { topics: ['Multi-step synthesis', 'Advanced purification', 'Spectroscopic analysis (NMR,IR,MS)'], duration: 22, skills: 'Advanced synthesis' }
                    }, prerequisites: 'None', tags: ['Organic Chemistry', 'Synthesis', 'NMR']
                },
                {
                    id: 'ph-y1-2', name: 'Pharmacology Lab-I', icon: '💊', semester: 2, branch: 'Pharmacy',
                    modes: {
                        easy: { topics: ['Drug classification', 'Drug action mechanisms', 'Receptor types', 'Basic pharmacokinetics'], duration: 13, skills: 'Pharmacology fundamentals' },
                        medium: { topics: ['Dose-response relationships', 'Drug interactions', 'Pharmacokinetic calculations', 'ROA effects'], duration: 17, skills: 'Pharmacological analysis' },
                        hard: { topics: ['Advanced PK modeling', 'Drug toxicity assessment', 'Therapeutic drug monitoring'], duration: 20, skills: 'Advanced pharmacology' }
                    }, prerequisites: 'None', tags: ['Pharmacology', 'Drug Action', 'PK']
                }
            ],
            year2: [
                {
                    id: 'ph-y2-1', name: 'Pharmaceutics Lab-I', icon: '🏥', semester: 3, branch: 'Pharmacy',
                    modes: {
                        easy: { topics: ['Tablet formulation', 'Powder mixing', 'Tablet compression', 'Hardness/friability testing'], duration: 14, skills: 'Formulation basics' },
                        medium: { topics: ['Capsule filling', 'Ointment/cream formulation', 'Emulsion preparation', 'Dissolution testing'], duration: 18, skills: 'Dosage form technology' },
                        hard: { topics: ['Formulation optimization', 'Stability testing', 'Bioavailability enhancement', 'Advanced delivery systems'], duration: 22, skills: 'Advanced pharmaceutics' }
                    }, prerequisites: 'Pharmaceutical Chemistry', tags: ['Pharmaceutics', 'Formulation', 'Drug Delivery']
                },
                {
                    id: 'ph-y2-2', name: 'Pharmaceutical Analysis Lab', icon: '🔬', semester: 4, branch: 'Pharmacy',
                    modes: {
                        easy: { topics: ['Gravimetric analysis', 'Volumetric titrations', 'pH measurements', 'Spectrophotometry basics'], duration: 13, skills: 'Analytical basics' },
                        medium: { topics: ['Instrumental analysis', 'UV-Vis spectroscopy', 'Chromatography (TLC, paper)'], duration: 17, skills: 'Intermediate analysis' },
                        hard: { topics: ['HPLC & GC', 'Mass spectrometry', 'Advanced chromatography', 'Method development'], duration: 20, skills: 'Advanced analysis' }
                    }, prerequisites: 'Pharmaceutical Chemistry', tags: ['HPLC', 'Analysis', 'Spectroscopy']
                }
            ],
            year3: [
                {
                    id: 'ph-y3-1', name: 'Pharmaceutical Analysis Lab-II', icon: '🧫', semester: 5, branch: 'Pharmacy',
                    modes: {
                        easy: { topics: ['HPLC system operation', 'Column selection', 'Method development fundamentals', 'Chromatogram interpretation'], duration: 13, skills: 'HPLC basics' },
                        medium: { topics: ['Method validation (ICH)', 'Impurity profiling', 'Quantitative analysis', 'Column optimization'], duration: 17, skills: 'Method development' },
                        hard: { topics: ['Advanced HPLC (gradient, RP)', 'Chiral separation', 'Method transfer', 'Regulatory compliance'], duration: 20, skills: 'Advanced HPLC' }
                    }, prerequisites: 'Pharmaceutical Analysis', tags: ['HPLC', 'ICH', 'Method Validation']
                },
                {
                    id: 'ph-y3-2', name: 'Pharmacology Lab-II', icon: '🐭', semester: 6, branch: 'Pharmacy',
                    modes: {
                        easy: { topics: ['Animal handling (ethics)', 'Study design', 'Behavioral observation', 'Data collection'], duration: 12, skills: 'Animal study basics' },
                        medium: { topics: ['Toxicity assessment', 'Bioavailability studies', 'PK sampling', 'Statistical analysis'], duration: 16, skills: 'Preclinical studies' },
                        hard: { topics: ['Clinical trial protocols', 'In vivo/ex vivo models', 'Advanced bioanalysis', 'FDA/EMA guidance'], duration: 20, skills: 'Clinical pharmacology' }
                    }, prerequisites: 'Pharmacology Lab-I', tags: ['Pharmacology', 'Preclinical', 'Animal Studies']
                }
            ],
            year4: [
                {
                    id: 'ph-y4-1', name: 'Regulatory Affairs & QA Lab', icon: '📋', semester: 7, branch: 'Pharmacy',
                    modes: {
                        easy: { topics: ['GMP fundamentals', 'Documentation requirements', 'Quality standards', 'Compliance basics'], duration: 12, skills: 'Regulatory basics' },
                        medium: { topics: ['QC procedures', 'SOPs', 'Audit processes', 'Regulatory submissions'], duration: 16, skills: 'Quality management' },
                        hard: { topics: ['Advanced regulatory compliance', 'FDA/EMA regulations', 'Pharmacovigilance', 'Risk management'], duration: 20, skills: 'Regulatory affairs' }
                    }, prerequisites: 'Pharmaceutical Analysis', tags: ['GMP', 'Regulatory Affairs', 'ICH']
                },
                {
                    id: 'ph-y4-2', name: 'Project Work/Research Lab', icon: '📝', semester: 8, branch: 'Pharmacy',
                    modes: {
                        easy: { topics: ['Literature review', 'Research proposal', 'Problem definition', 'Basic experiments'], duration: 20, skills: 'Research basics' },
                        medium: { topics: ['Formulation development', 'Analytical method development', 'Experimental work', 'Report writing'], duration: 40, skills: 'Research execution' },
                        hard: { topics: ['Advanced pharmaceutical research', 'Manuscript writing', 'Publication work', 'Patent applications'], duration: 60, skills: 'Advanced research' }
                    }, prerequisites: 'All Year 4 Labs', tags: ['Research', 'Publication', 'Project']
                }
            ]
        },
        BT: {
            year1: [
                {
                    id: 'bt-y1-1', name: 'Basic Biochemistry Lab', icon: '🔬', semester: 1, branch: 'Biotechnology',
                    modes: {
                        easy: { 
                            id: 'bio-easy',
                            totalHours: 14,
                            totalMarks: 40,
                            skills: 'Basic biochemical tests',
                            description: 'Practical only - 7 hours hands-on skills + 7 hours theory',
                            practical: {
                                hours: 7,
                                sessions: 4,
                                batchSize: 30,
                                totalBatches: 1,
                                sessions: [
                                    {
                                        number: 1,
                                        title: 'Safety & Equipment',
                                        duration: '2h',
                                        objectives: ['Lab safety rules', 'Equipment identification', 'Pipette & burette usage', 'Emergency procedures'],
                                        capacity: 30,
                                        batches: [{ id: 'easy-s1-b1', days: 'Mon/Wed', time: '2-4 PM', capacity: 30, enrolled: 0 }]
                                    },
                                    {
                                        number: 2,
                                        title: 'Protein Tests',
                                        duration: '1.5h',
                                        objectives: ['Biuret test', 'Color identification', 'Observation recording'],
                                        capacity: 30,
                                        batches: [{ id: 'easy-s2-b1', days: 'Mon/Wed', time: '2-3:30 PM', capacity: 30, enrolled: 0 }]
                                    },
                                    {
                                        number: 3,
                                        title: 'Carbohydrate & Lipid Tests',
                                        duration: '2h',
                                        objectives: ['Fehling test', 'Iodine starch test', 'Sudan test', 'Result recording'],
                                        capacity: 30,
                                        batches: [{ id: 'easy-s3-b1', days: 'Tue/Thu', time: '2-4 PM', capacity: 30, enrolled: 0 }]
                                    },
                                    {
                                        number: 4,
                                        title: 'pH Measurement',
                                        duration: '1.5h',
                                        objectives: ['pH scale understanding', 'pH paper usage', 'Solution measurement', 'Values recording'],
                                        capacity: 30,
                                        batches: [{ id: 'easy-s4-b1', days: 'Tue/Thu', time: '2-3:30 PM', capacity: 30, enrolled: 0 }]
                                    }
                                ]
                            },
                            theory: {
                                hours: 7,
                                modules: 5,
                                format: 'Self-paced (2-3 hours/week)',
                                modules: [
                                    { title: 'Biomolecule Basics', hours: 1.5 },
                                    { title: 'Proteins', hours: 1.5 },
                                    { title: 'Carbohydrates', hours: 1.5 },
                                    { title: 'Lipids & Other Basics', hours: 1.5 },
                                    { title: 'Concept Review', hours: 1 }
                                ]
                            },
                            assessment: {
                                practical: { safety: 10, execution: 15, observations: 10, report: 5, total: 40 },
                                theory: { concepts: 20, notes: 15, quiz: 5, total: 40 },
                                grandTotal: 40
                            },
                            resources: ['Safety Guidelines PDF', 'Equipment Basics Guide', 'Lab Report Template'],
                            topics: ['Carbohydrate identification', 'Protein identification (Biuret)', 'Lipid identification', 'pH & buffer solutions']
                        },
                        medium: { 
                            id: 'bio-medium',
                            totalHours: 18,
                            totalMarks: 80,
                            skills: 'Biochemical analysis with understanding',
                            description: 'Practical (9 hours) + Theory (9 hours)',
                            practical: {
                                hours: 9,
                                sessions: 5,
                                batchSize: 28,
                                totalBatches: 2,
                                sessions: [
                                    {
                                        number: 1,
                                        title: 'Safety & Equipment (Advanced)',
                                        duration: '2h',
                                        objectives: ['Detailed safety', 'Equipment use', 'Measurement accuracy', 'Housekeeping'],
                                        capacity: 28,
                                        batches: [
                                            { id: 'med-s1-b1', days: 'Mon/Wed', time: '2-4 PM', capacity: 28, enrolled: 0 },
                                            { id: 'med-s1-b2', days: 'Tue/Thu', time: '2-4 PM', capacity: 28, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 2,
                                        title: 'Protein Analysis',
                                        duration: '2h',
                                        objectives: ['Biuret test', 'Xanthoproteic test', 'Understanding chemistry', 'Quantitative estimation'],
                                        capacity: 28,
                                        batches: [
                                            { id: 'med-s2-b1', days: 'Mon/Wed', time: '2-4 PM', capacity: 28, enrolled: 0 },
                                            { id: 'med-s2-b2', days: 'Tue/Thu', time: '2-4 PM', capacity: 28, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 3,
                                        title: 'Carbohydrate Analysis',
                                        duration: '2h',
                                        objectives: ['Fehling test', 'Iodine test', 'Molisch test', 'Quantitative measurement'],
                                        capacity: 28,
                                        batches: [
                                            { id: 'med-s3-b1', days: 'Mon/Wed', time: '2-4 PM', capacity: 28, enrolled: 0 },
                                            { id: 'med-s3-b2', days: 'Tue/Thu', time: '2-4 PM', capacity: 28, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 4,
                                        title: 'Lipid Tests',
                                        duration: '1.5h',
                                        objectives: ['Sudan staining', 'Grease spot test', 'Emulsion test', 'Identify unknowns'],
                                        capacity: 28,
                                        batches: [
                                            { id: 'med-s4-b1', days: 'Mon/Wed', time: '4-5:30 PM', capacity: 28, enrolled: 0 },
                                            { id: 'med-s4-b2', days: 'Tue/Thu', time: '4-5:30 PM', capacity: 28, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 5,
                                        title: 'pH & Osmosis',
                                        duration: '1.5h',
                                        objectives: ['pH meter usage', 'Osmosis observation', 'Water movement', 'Cellular biology'],
                                        capacity: 28,
                                        batches: [
                                            { id: 'med-s5-b1', days: 'Mon/Wed', time: '4-5:30 PM', capacity: 28, enrolled: 0 },
                                            { id: 'med-s5-b2', days: 'Tue/Thu', time: '4-5:30 PM', capacity: 28, enrolled: 0 }
                                        ]
                                    }
                                ]
                            },
                            theory: {
                                hours: 9,
                                modules: 6,
                                format: 'Self-paced (3 hours/week for 3 weeks)',
                                modules: [
                                    { title: 'Biomolecule Foundations', hours: 1 },
                                    { title: 'Proteins - Detailed', hours: 2 },
                                    { title: 'Carbohydrates - Detailed', hours: 2 },
                                    { title: 'Lipids & Nucleic Acids', hours: 2 },
                                    { title: 'Cellular Chemistry', hours: 1.5 },
                                    { title: 'Practice Problems & Review', hours: 0.5 }
                                ]
                            },
                            assessment: {
                                practical: { performance: 20, observations: 20, report: 25, understanding: 15, total: 80 },
                                theory: { concepts: 40, problems: 32, test: 8, total: 80 },
                                grandTotal: 80
                            },
                            resources: ['Biochemistry Notes 100+ pages', 'Practice Problems', 'Mechanism Diagrams', 'Video Transcripts'],
                            topics: ['Enzyme kinetics', 'Protein estimation (Bradford)', 'Enzyme assays', 'Chromatography basics']
                        },
                        hard: { 
                            id: 'bio-hard',
                            totalHours: 22,
                            totalMarks: 100,
                            skills: 'Advanced biochemistry research-level',
                            description: 'Practical (11 hours) + Theory (11 hours)',
                            practical: {
                                hours: 11,
                                sessions: 6,
                                batchSize: 25,
                                totalBatches: 3,
                                sessions: [
                                    {
                                        number: 1,
                                        title: 'Advanced Safety & Techniques',
                                        duration: '2h',
                                        objectives: ['Emergency procedures', 'Precision measurement', 'Advanced operations', 'Troubleshooting'],
                                        capacity: 25,
                                        batches: [
                                            { id: 'hard-s1-b1', days: 'Mon/Wed', time: '2-4 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s1-b2', days: 'Tue/Thu', time: '2-4 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s1-b3', days: 'Fri', time: '2-4 PM', capacity: 25, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 2,
                                        title: 'Protein Analysis - Quantitative',
                                        duration: '2h',
                                        objectives: ['Standard curves', 'Absorbance measurement', 'Calculations', 'Statistical analysis'],
                                        capacity: 25,
                                        batches: [
                                            { id: 'hard-s2-b1', days: 'Mon/Wed', time: '2-4 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s2-b2', days: 'Tue/Thu', time: '2-4 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s2-b3', days: 'Fri', time: '2-4 PM', capacity: 25, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 3,
                                        title: 'Carbohydrate Analysis - Advanced',
                                        duration: '2h',
                                        objectives: ['Multiple methods', 'Chromatography', 'Data analysis', 'Method comparison'],
                                        capacity: 25,
                                        batches: [
                                            { id: 'hard-s3-b1', days: 'Mon/Wed', time: '4-6 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s3-b2', days: 'Tue/Thu', time: '4-6 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s3-b3', days: 'Fri', time: '4-6 PM', capacity: 25, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 4,
                                        title: 'Lipid Extraction & Quantification',
                                        duration: '2h',
                                        objectives: ['Advanced extraction', 'Quantification', 'Calculations', 'Safety procedures'],
                                        capacity: 25,
                                        batches: [
                                            { id: 'hard-s4-b1', days: 'Mon/Wed', time: '4-6 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s4-b2', days: 'Tue/Thu', time: '4-6 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s4-b3', days: 'Fri', time: '4-6 PM', capacity: 25, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 5,
                                        title: 'pH Analysis & Osmosis',
                                        duration: '2h',
                                        objectives: ['Buffer capacity', 'pH calibration', 'Osmotic pressure', 'Calculations'],
                                        capacity: 25,
                                        batches: [
                                            { id: 'hard-s5-b1', days: 'Mon/Wed', time: '6-8 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s5-b2', days: 'Tue/Thu', time: '6-8 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s5-b3', days: 'Fri', time: '6-8 PM', capacity: 25, enrolled: 0 }
                                        ]
                                    },
                                    {
                                        number: 6,
                                        title: 'Enzyme Basics & Design',
                                        duration: '1h',
                                        objectives: ['Enzyme kinetics', 'Activity measurement', 'Experiment design', 'Problem solving'],
                                        capacity: 25,
                                        batches: [
                                            { id: 'hard-s6-b1', days: 'Mon', time: '8-9 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s6-b2', days: 'Wed', time: '8-9 PM', capacity: 25, enrolled: 0 },
                                            { id: 'hard-s6-b3', days: 'Fri', time: '8-9 PM', capacity: 25, enrolled: 0 }
                                        ]
                                    }
                                ]
                            },
                            theory: {
                                hours: 11,
                                modules: 7,
                                format: 'Self-paced (3 hours/week for 4 weeks)',
                                modules: [
                                    { title: 'Molecular Biochemistry Foundations', hours: 1.5 },
                                    { title: 'Protein Biochemistry - Advanced', hours: 2.5 },
                                    { title: 'Carbohydrate Chemistry - Advanced', hours: 2.5 },
                                    { title: 'Lipid & Nucleic Acid Chemistry', hours: 2.5 },
                                    { title: 'Enzyme Kinetics & Catalysis', hours: 1.5 },
                                    { title: 'Metabolic Pathways & Regulation', hours: 1 },
                                    { title: 'Advanced Applications & Research', hours: 0.5 }
                                ]
                            },
                            assessment: {
                                practical: { excellence: 20, data: 25, report: 30, thinking: 15, presentation: 10, total: 100 },
                                theory: { concepts: 50, problems: 33, comprehensive: 17, total: 100 },
                                grandTotal: 100
                            },
                            resources: ['Advanced Notes 150+ pages', 'Research Papers', 'Advanced Problems 100+', 'Mechanisms & Applications'],
                            topics: ['Enzyme purification', 'Kinetic modeling', 'Advanced separation', 'Protein structure analysis']
                        }
                    }, 
                    prerequisites: 'None', 
                    tags: ['Biochemistry', 'Enzymes', 'Proteins'],
                    instructor: 'Dr. Rajesh Kumar',
                    location: 'Lab Block A (Rooms 101-104)',
                    contact: 'biochem@nltsdp.edu.in'
                },
                {
                    id: 'bt-y1-2', name: 'Microbiology Lab-I', icon: '🦠', semester: 2, branch: 'Biotechnology',
                    modes: {
                        easy: { topics: ['Microscopy techniques', 'Bacterial staining', 'Culture media prep', 'Aseptic handling'], duration: 14, skills: 'Microbiology basics' },
                        medium: { topics: ['Gram staining', 'Culture media types', 'Bacterial morphology', 'Colony characteristics'], duration: 16, skills: 'Microbial techniques' },
                        hard: { topics: ['Microorganism isolation & identification', 'Antibiotic sensitivity testing', 'Biochemical ID tests', 'Bacterial enumeration'], duration: 20, skills: 'Advanced microbiology' }
                    }, prerequisites: 'None', tags: ['Microbiology', 'Staining', 'Culture']
                }
            ],
            year2: [
                {
                    id: 'bt-y2-1', name: 'Molecular Biology Lab-I', icon: '🧬', semester: 3, branch: 'Biotechnology',
                    modes: {
                        easy: { topics: ['DNA/RNA extraction', 'Gel electrophoresis basics', 'Agarose gel preparation', 'Band visualization'], duration: 14, skills: 'Molecular biology basics' },
                        medium: { topics: ['PCR basics', 'Restriction enzyme digestion', 'DNA ligation', 'Competent cell preparation'], duration: 18, skills: 'Molecular cloning basics' },
                        hard: { topics: ['Advanced cloning', 'Southern blotting', 'qPCR', 'DNA sequencing concepts'], duration: 22, skills: 'Advanced molecular biology' }
                    }, prerequisites: 'Basic Biochemistry', tags: ['PCR', 'Cloning', 'DNA']
                },
                {
                    id: 'bt-y2-2', name: 'Genetics Lab-I', icon: '🧫', semester: 4, branch: 'Biotechnology',
                    modes: {
                        easy: { topics: ['Chromosome observation', 'Karyotyping', 'Mitosis & meiosis', 'Inheritance patterns'], duration: 13, skills: 'Genetics basics' },
                        medium: { topics: ['Mendelian genetics', 'Genetic crosses', 'Pedigree analysis', 'Linkage & recombination'], duration: 17, skills: 'Inheritance genetics' },
                        hard: { topics: ['Linkage analysis & mapping', 'Mutation studies', 'Population genetics', 'Genetic variation analysis'], duration: 20, skills: 'Advanced genetics' }
                    }, prerequisites: 'Biochemistry Lab', tags: ['Genetics', 'Chromosomes', 'Heredity']
                }
            ],
            year3: [
                {
                    id: 'bt-y3-1', name: 'Bioprocess Engineering Lab', icon: '⚗️', semester: 5, branch: 'Biotechnology',
                    modes: {
                        easy: { topics: ['Bioreactor types & design', 'Parameter monitoring (pH, DO, temp)', 'Aseptic conditions', 'Basic process control'], duration: 14, skills: 'Bioprocess basics' },
                        medium: { topics: ['Fed-batch fermentation', 'Process optimization', 'Growth kinetics', 'Downstream processing'], duration: 18, skills: 'Bioprocess technology' },
                        hard: { topics: ['Scale-up design', 'Process validation', 'Quality by Design (QbD)', 'Advanced bioreactor ops'], duration: 21, skills: 'Advanced bioprocessing' }
                    }, prerequisites: 'Microbiology Lab', tags: ['Bioreactor', 'Fermentation', 'Scale-up']
                },
                {
                    id: 'bt-y3-2', name: 'Molecular Biology Lab-II', icon: '🔬', semester: 5, branch: 'Biotechnology',
                    modes: {
                        easy: { topics: ['Protein synthesis basics', 'Expression vector design', 'Transformation', 'Expression systems'], duration: 14, skills: 'Protein production basics' },
                        medium: { topics: ['Plasmid construction', 'Gene cloning strategies', 'Recombinant protein production', 'Purification'], duration: 18, skills: 'Recombinant technology' },
                        hard: { topics: ['CRISPR/Cas9', 'Synthetic biology', 'Advanced genetic engineering', 'Bioinformatics integration'], duration: 22, skills: 'Genetic engineering' }
                    }, prerequisites: 'Molecular Biology Lab-I', tags: ['CRISPR', 'Gene Editing', 'Recombinant DNA']
                },
                {
                    id: 'bt-y3-3', name: 'Bioinformatics Lab', icon: '💻', semester: 6, branch: 'Biotechnology',
                    modes: {
                        easy: { topics: ['Sequence databases (GenBank, UniProt)', 'BLAST searching', 'Sequence format conversions', 'Basic sequence analysis'], duration: 12, skills: 'Bioinformatics basics' },
                        medium: { topics: ['Sequence alignment (CLUSTAL)', 'Phylogenetic trees', 'Gene prediction', 'Protein structure basics'], duration: 16, skills: 'Sequence analysis' },
                        hard: { topics: ['Protein structure prediction', 'Molecular docking', 'Systems biology', 'Genomics data analysis'], duration: 20, skills: 'Advanced bioinformatics' }
                    }, prerequisites: 'Molecular Biology Lab-I', tags: ['Bioinformatics', 'BLAST', 'Phylogenetics']
                }
            ],
            year4: [
                {
                    id: 'bt-y4-1', name: 'Genomics & Proteomics Lab', icon: '🧬', semester: 7, branch: 'Biotechnology',
                    modes: {
                        easy: { topics: ['DNA sequencing basics', 'Gene expression (PCR)', 'Microarray intro', 'Data interpretation'], duration: 13, skills: 'Genomics basics' },
                        medium: { topics: ['Microarray analysis', 'RNA-seq', 'Protein identification', 'Mass spectrometry basics'], duration: 17, skills: 'Genomics & proteomics' },
                        hard: { topics: ['NGS analysis', 'Bioinformatics pipeline', 'Protein quantification', 'Systems biology'], duration: 21, skills: 'Advanced genomics/proteomics' }
                    }, prerequisites: 'Molecular Biology Lab-II', tags: ['Genomics', 'Proteomics', 'NGS']
                },
                {
                    id: 'bt-y4-2', name: 'Project Work/Research Lab', icon: '📝', semester: 8, branch: 'Biotechnology',
                    modes: {
                        easy: { topics: ['Literature review', 'Research proposal', 'Problem identification', 'Preliminary experiments'], duration: 20, skills: 'Research fundamentals' },
                        medium: { topics: ['Experimental design', 'Data collection & analysis', 'Research methodology', 'Poster presentation'], duration: 40, skills: 'Research execution' },
                        hard: { topics: ['Advanced research', 'Manuscript preparation', 'Publication-ready research', 'Advanced data analysis'], duration: 60, skills: 'Advanced research' }
                    }, prerequisites: 'All Year 4 Labs', tags: ['Research', 'Publication', 'Project']
                }
            ]
        }
    },

    // ---- Student Demo Data ----
    student: {
        name: 'Priya Sharma',
        enrollment: 'BTech/CSE/2022/001',
        branch: 'CSE',
        semester: 5,
        institute: 'IIT Bombay',
        email: 'priya.sharma@iitb.ac.in',
        avatar: 'PS',
        completedLabs: 14,
        pendingLabs: 4,
        totalLabs: 18,
        overallScore: 87.4,
        certificates: 8,
        streak: 12,
        rank: 3,
        batchStrength: 120,
        recentActivity: [
            { lab: 'Data Structures Lab', mode: 'Hard', score: 92, date: '2024-02-15', status: 'completed' },
            { lab: 'Computer Networks Lab', mode: 'Medium', score: 85, date: '2024-02-10', status: 'completed' },
            { lab: 'OOP Lab', mode: 'Hard', score: 88, date: '2024-02-01', status: 'completed' },
            { lab: 'DBMS Lab', mode: 'Easy', score: 95, date: '2024-01-28', status: 'completed' }
        ],
        upcomingLabs: [
            { lab: 'Web Applications Development', date: '2024-02-25', mode: 'Medium', time: '10:00 AM' },
            { lab: 'Software Testing Lab', date: '2024-03-02', mode: 'Hard', time: '2:00 PM' },
            { lab: 'Cloud Computing Lab', date: '2024-03-08', mode: 'Easy', time: '10:00 AM' }
        ],
        announcements: [
            { title: 'Lab Exam Schedule Released', content: 'End semester lab exams will be held from March 15-25, 2024.', date: '2024-02-18', category: 'exam', important: true },
            { title: 'New ML Lab Resources Added', content: 'Video lectures and datasets for Machine Learning Lab have been uploaded.', date: '2024-02-15', category: 'resource', important: false },
            { title: 'NLTSDP Certificate Upgrade', content: 'Certificates now include QR code verification for employers.', date: '2024-02-12', category: 'update', important: false }
        ],
        notifications: [
            { title: 'Assignment Due Tomorrow', text: 'Web Applications Dev - Assignment 3 is due on Feb 23', time: '2 hours ago', type: 'warning', unread: true },
            { title: 'Score Updated', text: 'Your DBMS Lab score has been updated to 95/100', time: '5 hours ago', type: 'success', unread: true },
            { title: 'New Announcement', text: 'Lab exam schedule has been released by admin', time: '1 day ago', type: 'info', unread: false }
        ]
    },

    // ---- Faculty Demo Data ----
    faculty: {
        name: 'Dr. Rajesh Kumar',
        employeeId: 'FAC/CSE/2018/012',
        department: 'CSE',
        designation: 'Associate Professor',
        institute: 'IIT Bombay',
        email: 'rajesh.kumar@iitb.ac.in',
        avatar: 'RK',
        totalStudents: 240,
        activeLabSessions: 3,
        pendingSubmissions: 18,
        avgClassScore: 82.5,
        labsManaged: 6
    },

    // ---- Admin Demo Data ----
    admin: {
        name: 'Prof. Meena Patel',
        role: 'Institute Admin',
        institute: 'IIT Bombay',
        email: 'admin@iitb.ac.in',
        avatar: 'MP',
        totalStudents: 3200,
        totalFaculty: 280,
        totalDepts: 12,
        activeEnrollments: 3100,
        labUtilization: 76.4
    },

    // ---- Ministry Demo Data ----
    ministry: {
        name: 'Dr. Arun Verma',
        role: 'Ministry Official',
        designation: 'Joint Director, Technical Education',
        institution: 'Ministry of Education, GoI',
        email: 'arun.verma@education.gov.in',
        avatar: 'AV',
        totalInstitutes: 487,
        totalStudents: 1245000,
        totalLabs: 12400,
        nationalAvgScore: 79.2,
        certIssued: 425000
    },

    // ---- Certificate Data ----
    certificates: [
        { id: 'CERT-001', lab: 'Basic Programming Lab (C/C++)', branch: 'CSE', mode: 'Hard', score: 92, date: '2023-12-15', status: 'issued' },
        { id: 'CERT-002', lab: 'Web Development Basics', branch: 'CSE', mode: 'Medium', score: 88, date: '2024-01-10', status: 'issued' },
        { id: 'CERT-003', lab: 'Database Fundamentals', branch: 'CSE', mode: 'Hard', score: 91, date: '2024-01-22', status: 'issued' },
        { id: 'CERT-004', lab: 'Data Structures Lab', branch: 'CSE', mode: 'Hard', score: 90, date: '2024-02-01', status: 'issued' },
        { id: 'CERT-005', lab: 'OOP Lab', branch: 'CSE', mode: 'Medium', score: 85, date: '2024-02-05', status: 'issued' }
    ],

    // ---- Helper: Get all labs for a branch ----
    getAllLabsForBranch(branchKey) {
        const b = this.labs[branchKey];
        if (!b) return [];
        return Object.values(b).flat();
    }
};

// Export for module use
if (typeof module !== 'undefined') module.exports = NLTSDP;
