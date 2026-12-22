(() => {
  const SOURCE_URL = 'https://y26btech.klef.in/';
  const LEVELS = [
    { level: 'L0', year: 'Y1' },
    { level: 'L1', year: 'Y2' },
    { level: 'L2', year: 'Y2–3' },
    { level: 'L3', year: 'Y3–4' },
  ];

  // Certification ladders transcribed from the Y26 portal. Each set has
  // domain title + L0, L1, L2, L3 certification names, in displayed order.
  const SETS = {
    csePbl: [
      ['AI / ML', 'NVIDIA DLI Deep Learning Certification', 'NVIDIA DLI Computer Vision Specialization', 'NVIDIA DLI Advanced Deep Learning', 'Google Cloud Professional Machine Learning Engineer'],
      ['GenAI', 'NVIDIA DLI Generative AI with LLMs', 'NVIDIA DLI Building RAG Agents with LLMs', 'NVIDIA DLI Advanced Generative AI', 'AWS Certified Generative AI Developer – Professional (AIP-C01)'],
      ['Cyber Security', 'CompTIA Security+ (SY0-701)', 'CompTIA PenTest+ (PT0-003)', 'EC-Council Certified Ethical Hacker v13 (312-50)', 'Offensive Security Certified Professional (OSCP — PEN-200)'],
      ['Cloud', 'Google Cloud Associate Cloud Engineer', 'AWS Solutions Architect Associate (SAA-C03)', 'CKAD — Certified Kubernetes Application Developer', 'AWS Certified DevOps Engineer – Professional'],
      ['Full Stack', 'GitHub Foundations Certification', 'MongoDB Associate Developer for Node.js', 'MongoDB Professional Developer', 'Red Hat Certified EAP Developer'],
      ['Data Science', 'DASCA Certified Data Analyst', 'Databricks Data Engineer Associate', 'AWS ML Engineer – Associate (MLA-C01)', 'Databricks Certified Data Engineer Professional'],
      ['Networking', 'Juniper JNCIA-Junos', 'Juniper JNCIA-Cloud', 'Juniper JNCIA-Cloud', 'Juniper JNCIA-Cloud'],
      ['Programming/DSA', 'Python Institute PCEP — Entry-Level', 'Python Institute PCAP — Associate', 'Python Institute PCPP1 — Professional', 'Spring Professional Certification'],
    ],
    cseRegular: [
      ['AI / ML', 'DASAC Certified Data Scientist', 'Google Cloud Professional ML Engineer', 'Google Cloud Professional ML Engineer', 'AWS ML Engineer – Associate (MLA-C01)'],
      ['GenAI', 'Google Cloud Generative AI Leader', 'DASAC Certified GenAI Engineer', 'Databricks Certified GenAI Engineer Professional', 'Google Cloud Professional ML Engineer'],
      ['Cyber Security', 'Cisco CCST Cybersecurity', 'CompTIA CySA+ (CS0-003)', 'Cisco CyberOps Associate (200-201)', 'AWS Security Specialty'],
      ['Cloud', 'AWS Certified Cloud Practitioner (CLF-C02)', 'Microsoft Azure Administrator Associate (AZ-104)', 'AWS Developer Associate (DVA-C02)', 'Microsoft DevOps Engineer Expert (AZ-400)'],
      ['Full Stack', 'MongoDB Associate Developer', 'Oracle Java SE 11 Programmer I (1Z0-819)', 'Oracle Java SE 11 Programmer II', 'Spring Professional Certification'],
      ['Data Science', 'SAS Certified Specialist: Base Programming', 'Microsoft Azure Data Scientist Associate (DP-100)', 'Databricks Machine Learning Associate', 'Google Cloud Professional Data Engineer'],
      ['Networking', 'Cisco CCST Networking', 'Cisco CCNA (200-301)', 'Cisco CCNA (200-301)', 'Cisco CCNA (200-301)'],
      ['Programming/DSA', 'LeetCode 100 Problems Milestone', 'Oracle Java SE 11 Programmer I (1Z0-819)', 'Oracle Java SE 11 Programmer II', 'Oracle Java SE 17 Developer'],
    ],
    electronicsPbl: [
      ['VLSI', 'AMD/Xilinx Vitis Embedded Designer (FPGA Lab)', 'Cadence Certified Virtuoso Designer (Analog/Mixed-Signal Lab)', 'Synopsys Design Compiler Certified Engineer (Lab)', 'Cadence Innovus Certified Implementation Engineer (Lab)'],
      ['Embedded / IoT', 'Arduino Certified Maker (Theory + Project Portfolio)', 'STMicroelectronics STM32 Professional (Lab)', 'ARM Accredited Cortex-M Engineer (Performance-Based)', 'AWS IoT Foundation Specialty (MCQ)'],
      ['Edge AI', 'NVIDIA DLI Computer Vision Specialization (Lab)', 'NVIDIA DLI Getting Started with Jetson (Hands-On Lab)', 'NVIDIA DLI TensorRT Optimization for Edge Inference (Lab)', 'NVIDIA DLI DeepStream for Edge AI Vision (Lab)'],
      ['Comms / RF', 'MathWorks Signal Processing Toolbox Associate (Hands-On)', 'Cisco CCNA (200-301, MCQ)', 'MathWorks MATLAB Communications Toolbox Professional (Lab)', 'Keysight Certified RF Test Engineer (Lab)'],
      ['Robotics', 'NI LabVIEW Certified Developer (CLD, Lab)', 'ROS-Industrial Foundation Cert (Theory + Lab)', 'NVIDIA DLI Computer Vision Specialization (Lab)', 'KUKA Robot Programming Basic (Lab)'],
      ['Software / AI', 'Python Institute PCEP — Entry-Level (Lab)', 'Python Institute PCAP — Associate (Lab)', 'NVIDIA DLI Generative AI with LLMs (Lab)', 'AWS ML Specialty (MLS-C01, Mixed)'],
    ],
    electronicsRegular: [
      ['VLSI', 'NPTEL Digital VLSI System Design (Theory)', 'AMD/Xilinx FPGA Fundamentals (MCQ Theory)', 'NPTEL VLSI Design Certified Specialist (Theory)', 'Intel FPGA Foundation Certificate (MCQ)'],
      ['Embedded / IoT', 'Arduino Certified Maker (Theory + Project Portfolio)', 'STMicroelectronics STM32 Associate (MCQ)', 'Microchip MPLAB Certified Engineer (MCQ)', 'AWS IoT Foundation Specialty (MCQ)'],
      ['Edge AI', 'Google Cloud Professional ML Engineer (MCQ)', 'AWS ML Engineer Associate (MLA-C01, MCQ)', 'AWS ML Engineer Associate (MLA-C01, MCQ)', 'Google Cloud Professional ML Engineer (MCQ)'],
      ['Comms / RF', 'Cisco CCST Networking (MCQ)', 'Cisco CCNA (200-301, MCQ)', 'NPTEL 5G Wireless Communications (Theory)', 'NPTEL 5G Wireless Communications (Theory)'],
      ['Robotics', 'NI LabVIEW Certified Associate Developer (CLAD, MCQ)', 'ABB RobotStudio Associate (MCQ)', 'ABB RobotStudio Associate (MCQ)', 'Google Cloud Professional ML Engineer (MCQ)'],
      ['Software / AI', 'LeetCode 100 Problems Milestone (Audited)', 'Oracle Java SE 11 Programmer I (MCQ)', 'Google Cloud Professional ML Engineer (MCQ)', 'Google Cloud Professional ML Engineer (MCQ)'],
    ],
    mechPbl: [
      ['Smart Manufacturing', 'Autodesk Certified Professional: Inventor for Mechanical Design', 'Autodesk Certified Professional: Fusion 360', 'Siemens NX Design Associate (Live Model Build)', 'PTC Creo Parametric Associate (Performance-Based)'],
      ['Mechatronics', 'Arduino Certified — Maker (Theory)', 'NI LabVIEW Certified Developer (CLD) — Lab', 'ROS-Industrial Foundation Cert (Theory + Lab)', 'KUKA Robot Programming Basic (Hands-On)'],
      ['Mechanical Design', 'SolidWorks Certified Associate (CSWA) — Theory + Modelling', 'ANSYS Mechanical Professional (FEA Hands-On)', 'SolidWorks Certified Expert (CSWE) — Advanced Modelling', 'Dassault CATIA V5/V6 Mechanical Designer (Hands-On)'],
      ['Thermal & Energy', 'ANSYS Fluent CFD Professional (Hands-On)', 'ANSYS Fluent CFD Professional (Hands-On)', 'ASHRAE Certified HVAC Designer (HBDP) — Hands-On Design', 'ASHRAE Building Energy Modeling Professional (BEMP)'],
      ['AI for Engineering', 'Python Institute PCEP — Entry-Level (Lab)', 'NVIDIA DLI Deep Learning for Engineers (Lab)', 'NVIDIA DLI Physics-Informed Neural Networks (Lab)', 'Autodesk Generative Design for Manufacturing (Lab)'],
      ['Simulation / CAE', 'ANSYS Mechanical Professional (FEA Hands-On)', 'ANSYS Fluent CFD Professional (Hands-On)', 'ANSYS LS-DYNA Explicit Dynamics Professional (Lab)', 'COMSOL Multiphysics Specialist (MCQ + Workshop)'],
    ],
    mechRegular: [
      ['Smart Manufacturing', 'Autodesk Certified User: AutoCAD', 'Autodesk Certified User: Inventor', 'Siemens MindSphere Foundation (Industrial IoT Theory)', 'AWS IoT Foundation Specialty (Industrial Track)'],
      ['Mechatronics', 'Arduino Certified — Maker (Theory)', 'NI LabVIEW Certified Associate Developer (CLAD) — MCQ', 'ABB RobotStudio Associate (MCQ)', 'ABB RobotStudio Associate (MCQ)'],
      ['Mechanical Design', 'Autodesk Certified User: AutoCAD', 'ASME Y14.5 GD&T Fundamentals (MCQ Theory)', 'ANSYS Mechanical Associate (Theory)', 'SolidWorks Certified Associate (CSWA) — Theory + Modelling'],
      ['Thermal & Energy', 'BEE Certified Energy Auditor (MCQ Theory)', 'COMSOL Multiphysics Specialist (MCQ + Workshop)', 'CTI Thermal Performance Engineer Cert (Theory)', 'EV Battery Thermal Mgmt Specialist (FutureSkills Prime)'],
      ['AI for Engineering', 'Python Institute PCEP — Entry-Level (Lab)', 'Google Cloud Generative AI Leader (MCQ Awareness)', 'Google Cloud Professional ML Engineer (MCQ for Engineering Apps)', 'Google Cloud Professional ML Engineer (MCQ for Engineering Apps)'],
      ['Simulation / CAE', 'ANSYS Mechanical Associate (Theory)', 'ANSYS Mechanical Associate (Theory)', 'COMSOL Multiphysics Specialist (MCQ + Workshop)', 'COMSOL Multiphysics Specialist (MCQ + Workshop)'],
    ],
    civilPbl: [
      ['Structural', 'NPTEL Structural Analysis & Design (Theory)', 'ANSYS Civil Engineering FEA Professional (Lab)', 'CSI ETABS Professional Engineer (Performance-Based)', 'Bentley STAAD.Pro Advanced Designer (Lab)'],
      ['Infrastructure', 'Trimble Business Center Certified Professional (Surveying Lab)', 'Bentley OpenFlows WaterGEMS Professional (Lab)', 'Bentley OpenRoads Designer Professional (Lab)', 'Bentley OpenRoads Designer Professional (Lab)'],
      ['BIM / Digital', 'Autodesk Certified Professional: Revit for Architectural Design (Lab)', 'Autodesk Certified Professional: Revit Structure (Lab)', 'Autodesk Navisworks BIM Coordination Professional (Lab)', 'Bentley OpenBuildings Designer Professional (Lab)'],
      ['Geotechnical', 'NPTEL Geotechnical Engineering (Theory)', 'Bentley PLAXIS Geotechnical FEA Professional (Lab)', 'Bentley PLAXIS Geotechnical FEA Professional (Lab)', 'Bentley PLAXIS Geotechnical FEA Professional (Lab)'],
      ['Construction Mgmt', 'PMI Certified Associate in Project Management (CAPM, MCQ)', 'Oracle Primavera P6 Certified Professional (Lab)', 'Oracle Primavera P6 Certified Professional (Lab)', 'PMI Project Management Professional (PMP, MCQ)'],
    ],
    civilRegular: [
      ['Structural', 'NPTEL Structural Analysis & Design (Theory)', 'CSI ETABS Associate (MCQ + Theory)', 'Bentley STAAD.Pro Associate (MCQ)', 'CSI ETABS Associate (MCQ + Theory)'],
      ['Infrastructure', 'Autodesk Certified User: Civil 3D (MCQ)', 'NPTEL Water Resources Engineering (Theory)', 'NPTEL Transportation Engineering (Theory)', 'Autodesk Certified User: Civil 3D (MCQ)'],
      ['BIM / Digital', 'Autodesk Certified User: AutoCAD (MCQ)', 'Autodesk Certified User: Revit Architecture (MCQ)', 'buildingSMART Professional Certification — BIM Foundation (MCQ)', 'Autodesk Certified User: Revit Architecture (MCQ)'],
      ['Geotechnical', 'NPTEL Geotechnical Engineering (Theory)', 'Seequent GeoStudio Associate (MCQ + Workshop)', 'Seequent GeoStudio Associate (MCQ + Workshop)', 'Seequent GeoStudio Associate (MCQ + Workshop)'],
      ['Construction Mgmt', 'Microsoft Project Specialist (MCQ)', 'PMI Certified Associate in Project Management (CAPM, MCQ)', 'Oracle Primavera P6 Associate (MCQ)', 'PMI Certified Associate in Project Management (CAPM, MCQ)'],
    ],
  };

  const branchInfo = [
    { id: 'cse', label: 'CSE', name: 'Computer Science & Engineering', pbl: 'csePbl', regular: 'cseRegular' },
    { id: 'csit', label: 'CS&IT', name: 'Computer Science & Information Technology', pbl: 'csePbl', regular: 'cseRegular' },
    { id: 'aids', label: 'AI&DS', name: 'Artificial Intelligence & Data Science', pbl: 'csePbl', regular: 'cseRegular' },
    { id: 'ece', label: 'ECE', name: 'Electronics & Communication Engineering', pbl: 'electronicsPbl', regular: 'electronicsRegular' },
    { id: 'iot', label: 'IOT (CSE(IoT))', name: 'CSE (Internet of Things)', pbl: 'electronicsPbl', regular: 'electronicsRegular' },
    { id: 'eee', label: 'EEE', name: 'Electrical & Electronics Engineering', pbl: 'electronicsPbl', regular: 'electronicsRegular' },
    { id: 'mech', label: 'MECH', name: 'Mechanical Engineering', pbl: 'mechPbl', regular: 'mechRegular' },
    { id: 'civil', label: 'CIVIL', name: 'Civil Engineering', pbl: 'civilPbl', regular: 'civilRegular' },
    { id: 'biotech', label: 'BIOTECH', name: 'Biotechnology', pbl: 'mechPbl', regular: 'mechRegular', sourceIssue: true },
  ];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

  const section = document.getElementById('y25-pathways');
  if (!section) return;

  const branchSelect = section.querySelector('#y25-branch-select');
  const modeControls = section.querySelector('#y25-mode-controls');
  const cardsRoot = section.querySelector('#y25-pathway-cards');
  const status = section.querySelector('#y25-pathway-status');
  let selectedMode = '';

  branchSelect.innerHTML = branchInfo.map((branch) =>
    `<option value="${escapeHtml(branch.id)}">${escapeHtml(branch.label)} — ${escapeHtml(branch.name)}</option>`
  ).join('');

  function render() {
    const branch = branchInfo.find((item) => item.id === branchSelect.value) || branchInfo[0];
    const modes = [
      { label: 'PBL · Trimester', set: branch.pbl },
      { label: 'Regular · Semester', set: branch.regular },
      { label: 'LE · Semester', set: branch.regular },
    ];
    if (!modes.some((mode) => mode.label === selectedMode)) selectedMode = modes[0].label;

    modeControls.innerHTML = modes.map((mode) => `
      <button type="button" class="y25-mode-btn ${mode.label === selectedMode ? 'active' : ''}" data-mode="${escapeHtml(mode.label)}" aria-pressed="${mode.label === selectedMode}">
        ${escapeHtml(mode.label)}
      </button>
    `).join('');

    const mode = modes.find((item) => item.label === selectedMode) || modes[0];
    const pathwaySet = SETS[mode.set] || [];
    status.innerHTML = `
      <p class="text-sm text-slate-600">Showing <strong>${escapeHtml(mode.label)}</strong> certification ladders as listed in the <a class="font-semibold underline" href="${SOURCE_URL}" target="_blank" rel="noopener noreferrer">Y26 B.Tech portal</a>.</p>
      ${branch.sourceIssue ? '<p class="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-950"><strong>Source mismatch:</strong> The Y26 portal labels this branch Biotechnology, but the certification section displays Mechanical Engineering pathways. Those displayed pathways are shown here to match the portal; please verify with the university before treating them as Biotechnology recommendations.</p>' : ''}
    `;

    cardsRoot.innerHTML = pathwaySet.map(([specialization, ...certifications]) => `
      <article class="y25-path-card">
        <div class="mb-3 flex items-center justify-between gap-3">
          <h3 class="text-lg font-semibold text-slate-900">${escapeHtml(specialization)}</h3>
          <span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">L0–L3</span>
        </div>
        <ol class="space-y-2">
          ${certifications.map((certification, index) => {
            const level = LEVELS[index];
            return `<li class="y25-level-row level-${index}">
              <span class="y25-level-chip">${level.level}<small>${level.year}</small></span>
              <span class="min-w-0 text-sm font-medium leading-5 text-slate-800">${escapeHtml(certification)}</span>
            </li>`;
          }).join('')}
        </ol>
      </article>
    `).join('');
  }

  const nativeBranches = {
    cse: { group: 'cse', label: 'CSE' },
    ece: { group: 'electronics', label: 'ECE' },
    eee: { group: 'electronics', label: 'EEE' },
    me: { group: 'mech', label: 'MECH' },
    civil: { group: 'civil', label: 'CIVIL' },
    biotech: { group: 'mech', label: 'BIOTECH', sourceIssue: true },
  };
  const nativeModes = Object.create(null);
  const modeNames = ['PBL · Trimester', 'Regular · Semester', 'LE · Semester'];

  function nativePathSet(branch, mode) {
    const group = nativeBranches[branch]?.group;
    const suffix = mode === modeNames[0] ? 'Pbl' : 'Regular';
    return SETS[`${group}${suffix}`] || [];
  }

  function renderNativeBranchPathways() {
    const branchId = typeof chState === 'undefined' ? 'cse' : chState.branchId;
    const nativeBranch = nativeBranches[branchId];
    const branch = BRANCHES.find((item) => item.id === branchId);
    const chart = document.querySelector('#sec-certpath');
    const grid = chart?.querySelector('#cjGrid');
    if (!nativeBranch || !branch || !chart || !grid) return;

    // Keep the existing visualizer, priority chips, prices, and table intact.
    // Only replace the L0–L3 certification labels with the Y26 PBL names.
    const assignments = {
      cse: [1, 0, 3, 5, 2, 7, 4, 6],
      ece: [0, 0, 1, 3, 2, 0, 3, 4],
      eee: [1, 2, 3, 4, 0, 0, 3],
      me: [1, 3, 0, 2, 5, 3],
      civil: [2, 4, 2, 0, 2, 1],
      biotech: [0, 1, 2, 3, 4, 5],
    }[branchId] || [];
    const pathways = SETS[`${nativeBranch.group}Pbl`] || [];
    const certsForDomain = new Map();

    branch.domains.forEach((domain, index) => {
      const pathIndex = assignments[index];
      const pathway = pathIndex === undefined ? null : pathways[pathIndex];
      if (!pathway) return;
      const certifications = pathway.slice(1);
      ['L0', 'L1', 'L2', 'L3'].forEach((level, levelIndex) => {
        domain[level] = certifications[levelIndex];
      });
      certsForDomain.set(domain.domain, domain);
    });

    grid.querySelectorAll('.cj-row').forEach((row, index) => {
      const domain = branch.domains[index];
      if (!domain) return;
      row.querySelectorAll('.cj-card').forEach((card, levelIndex) => {
        const certification = domain[`L${levelIndex}`];
        if (!certification) return;
        const name = card.querySelector('.cj-cert-name');
        if (name) name.textContent = certification;
        card.href = certLink(certification);
        card.title = `Open ${certification}`;
      });
    });

    pages.querySelectorAll('#domBody .dom-row').forEach((row) => {
      const domainName = row.querySelector('td:first-child .font-semibold')?.textContent?.trim();
      const domain = certsForDomain.get(domainName);
      if (!domain) return;
      ['L0', 'L1', 'L2', 'L3'].forEach((level, index) => {
        const line = row.querySelectorAll('.cert-line')[index];
        if (!line) return;
        const value = line.querySelector('.v');
        if (value) {
          value.title = domain[level];
          value.innerHTML = certA(domain[level]);
        }
      });
    });

    pages.querySelectorAll('#domBody .expand-row').forEach((row) => {
      const domainName = row.previousElementSibling?.querySelector('td:first-child .font-semibold')?.textContent?.trim();
      const domain = certsForDomain.get(domainName);
      if (!domain) return;
      row.querySelectorAll('.lvl-badge').forEach((badge, index) => {
        const value = badge.querySelector('.mt-1\\.5');
        if (value) value.innerHTML = certA(domain[`L${index}`]);
      });
    });

    const heading = chart.querySelector('h3');
    if (heading) heading.textContent = 'Certification Journey: Foundation → Specialist';
  }

  window.renderY26BranchPathways = renderNativeBranchPathways;

  branchSelect.addEventListener('change', () => { selectedMode = ''; render(); });
  modeControls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-mode]');
    if (!button) return;
    selectedMode = button.dataset.mode;
    render();
  });
  section.querySelectorAll('[data-y25-source]').forEach((link) => { link.href = SOURCE_URL; });
  render();
  renderNativeBranchPathways();
})();
