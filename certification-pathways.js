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
    // Biotechnology: the Y26 portal shows Mechanical pathways under this
    // branch, so these two sets are NOT from the portal. They are
    // biotechnology-specific ladders for the department to verify.
    biotechPbl: [
      ['Bioinformatics & AI Biology', 'IBM Bioinformatics Foundations', 'IBM Bioinformatics Professional', 'NVIDIA BioNeMo Developer', 'AI for Drug Discovery Specialist'],
      ['Genomics, NGS & CRISPR', 'Illumina NGS Foundations', 'Illumina Genomics Certification', 'CRISPR Gene Editing Specialist (CRISPR Therapeutics)', 'Thermo Fisher Gene Therapy Vector Pro'],
      ['Synthetic Biology', 'Ginkgo Bioworks Foundations', 'Ginkgo Bioworks Synthetic Biology', 'Twist Bioscience DNA Design Pro', 'Biofoundry Operations Specialist'],
      ['Bioprocessing & Biopharma Mfg', 'Cytiva Bioprocess Foundations', 'Cytiva Bioprocess Engineering', 'Cytiva Downstream Purification', 'Merck Biotech Manufacturing (GMP)'],
      ['Protein Engineering', 'Thermo Fisher Foundations', 'Thermo Fisher Protein Engineering', 'Bio-Rad Antibody Engineering', 'Cryo-EM Data Analyst (Industry)'],
      ['Clinical Research / Reg Affairs', 'ICH-GCP Foundations', 'IQVIA Clinical Research Associate', 'IQVIA Clinical Research Professional', 'RAPS RAC (Regulatory Affairs)'],
    ],
    biotechRegular: [
      ['Bioinformatics & AI Biology', 'IBM Bioinformatics Foundations (MCQ)', 'LSSSDC Bioinformatics Associate / Analyst (NSQF, MCQ)', 'QIAGEN CLC Genomics Workbench Certification (MCQ)', 'IBM Bioinformatics Professional (MCQ)'],
      ['Genomics, NGS & CRISPR', 'Illumina NGS Foundations (Online, MCQ)', 'Thermo Fisher Ion Torrent NGS Fundamentals (MCQ)', 'IDT CRISPR Genome Editing Training Certificate (MCQ)', 'Illumina Genomics Certification (MCQ)'],
      ['Synthetic Biology', 'Ginkgo Bioworks Foundations (MCQ)', 'Benchling Molecular Biology Suite Certification (MCQ)', 'Twist Bioscience DNA Design Pro (MCQ)', 'Ginkgo Bioworks Synthetic Biology (MCQ)'],
      ['Bioprocessing & Biopharma Mfg', 'Cytiva Bioprocess Foundations (MCQ)', 'LSSSDC Production / Manufacturing Biologist (NSQF, MCQ)', 'Cytiva Downstream Purification (MCQ)', 'Cytiva Bioprocess Engineering (MCQ)'],
      ['Protein Engineering', 'Thermo Fisher Foundations (MCQ)', 'Bio-Rad Protein Electrophoresis & Western Blotting Certificate (MCQ)', 'Bio-Rad Antibody Engineering (MCQ)', 'Thermo Fisher Protein Engineering (MCQ)'],
      ['Clinical Research / Reg Affairs', 'ICH-GCP Foundations (MCQ)', 'LSSSDC Clinical Research Associate (NSQF, MCQ)', 'IQVIA Clinical Research Associate (MCQ)', 'RAPS RAC (Regulatory Affairs, MCQ)'],
    ],
  };

  // Second option at every level. A student completes EITHER the SETS
  // certification OR the one listed here — both sit at the same level.
  // These are added equivalents, not transcribed from the Y26 portal.
  // Rows are matched to SETS by domain title: [domain, L0, L1, L2, L3].
  const ALTERNATES = {
    csePbl: [
      ['AI / ML', 'AWS Certified AI Practitioner (AIF-C01)', 'Databricks Certified Machine Learning Associate', 'AWS Certified Machine Learning Engineer – Associate (MLA-C01)', 'Databricks Certified Machine Learning Professional'],
      ['GenAI', 'Google Cloud Generative AI Leader', 'NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)', 'Databricks Certified Generative AI Engineer Associate', 'NVIDIA-Certified Professional: Agentic AI (NCP-AAI)'],
      ['Cyber Security', 'ISC2 Certified in Cybersecurity (CC)', 'INE Security Junior Penetration Tester (eJPT)', 'Hack The Box Certified Penetration Testing Specialist (HTB CPTS)', 'GIAC Penetration Tester (GPEN)'],
      ['Cloud', 'Microsoft Azure Fundamentals (AZ-900)', 'Microsoft Azure Administrator Associate (AZ-104)', 'CKA — Certified Kubernetes Administrator', 'Google Cloud Professional Cloud DevOps Engineer'],
      ['Full Stack', 'GitLab Certified Git Associate', 'OpenJS Node.js Application Developer (JSNAD)', 'AWS Certified Developer – Associate (DVA-C02)', 'Google Cloud Professional Cloud Developer'],
      ['Data Science', 'Microsoft Power BI Data Analyst Associate (PL-300)', 'Snowflake SnowPro Core Certification', 'AWS Certified Data Engineer – Associate (DEA-C01)', 'Google Cloud Professional Data Engineer'],
      ['Networking', 'CompTIA Network+ (N10-009)', 'Cisco CCNA (200-301)', 'Juniper JNCIS-ENT (Enterprise Routing & Switching)', 'Cisco CCNP Enterprise (ENCOR 350-401)'],
      ['Programming/DSA', 'Oracle Certified Foundations Associate: Java (1Z0-811)', 'C++ Institute CPA — C++ Certified Associate Programmer', 'C++ Institute CPP — C++ Certified Professional Programmer', 'Oracle Certified Professional: Java SE 21 Developer (1Z0-830)'],
    ],
    cseRegular: [
      ['AI / ML', 'AWS Certified AI Practitioner (AIF-C01)', 'Databricks Certified Machine Learning Associate', 'Oracle Cloud Infrastructure Data Science Professional', 'Databricks Certified Machine Learning Professional'],
      ['GenAI', 'Oracle Cloud Infrastructure AI Foundations Associate', 'NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)', 'Oracle Cloud Infrastructure Generative AI Professional', 'AWS Certified Generative AI Developer – Professional (AIP-C01)'],
      ['Cyber Security', 'Microsoft Security, Compliance & Identity Fundamentals (SC-900)', 'CompTIA Security+ (SY0-701)', 'Microsoft Security Operations Analyst Associate (SC-200)', 'Google Cloud Professional Cloud Security Engineer'],
      ['Cloud', 'Google Cloud Digital Leader', 'Google Cloud Associate Cloud Engineer', 'Microsoft Azure Developer Associate (AZ-204)', 'AWS Certified Solutions Architect – Professional (SAP-C02)'],
      ['Full Stack', 'GitHub Foundations Certification', 'OpenJS Node.js Application Developer (JSNAD)', 'OpenJS Node.js Services Developer (JSNSD)', 'Red Hat Certified Cloud-Native Developer (EX378)'],
      ['Data Science', 'Tableau Desktop Specialist', 'AWS Certified Data Engineer – Associate (DEA-C01)', 'Snowflake SnowPro Core Certification', 'Databricks Certified Data Engineer Professional'],
      ['Networking', 'Juniper JNCIA-Junos', 'CompTIA Network+ (N10-009)', 'Juniper JNCIS-ENT (Enterprise Routing & Switching)', 'Cisco CCNP Enterprise (ENCOR 350-401)'],
      ['Programming/DSA', 'Oracle Certified Foundations Associate: Java (1Z0-811)', 'Python Institute PCAP — Associate', 'Python Institute PCPP1 — Professional', 'Oracle Certified Professional: Java SE 21 Developer (1Z0-830)'],
    ],
    electronicsPbl: [
      ['VLSI', 'Intel FPGA Quartus Prime Design Foundation (Lab)', 'Synopsys Custom Compiler Certified Designer (Analog Lab)', 'Cadence Genus Synthesis Solution Certified Engineer (Lab)', 'Synopsys IC Compiler II Certified Implementation Engineer (Lab)'],
      ['Embedded / IoT', 'ESSCI IoT Hardware Analyst (NSQF, Lab)', 'NXP MCUXpresso Embedded Developer (Lab)', 'ESSCI Embedded Software Engineer (NSQF, Lab)', 'ESSCI Embedded Full Stack IoT Analyst (NSQF, Lab)'],
      ['Edge AI', 'Intel Edge AI Certification — OpenVINO Toolkit (Lab)', 'STMicroelectronics STM32Cube.AI Edge AI Developer (Lab)', 'NVIDIA DLI Building Video AI Applications at the Edge on Jetson (Lab)', 'NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO)'],
      ['Comms / RF', 'MathWorks Certified MATLAB Associate (Hands-On)', 'Juniper JNCIA-Junos (MCQ)', 'Ansys HFSS Associate Certification (Lab)', 'Rohde & Schwarz Technology Academy — RF & Microwave Measurement (Lab)'],
      ['Robotics', 'Universal Robots e-Series Core Track (Lab)', 'The Construct ROS 2 Developer Certificate (Lab)', 'NVIDIA DLI Isaac Sim Robotics Fundamentals (Lab)', 'FANUC HandlingTool Operation & Programming (Lab)'],
      ['Software / AI', 'C++ Institute CPE — C++ Certified Entry-Level Programmer (Lab)', 'C++ Institute CPA — C++ Certified Associate Programmer (Lab)', 'NVIDIA DLI Fundamentals of Deep Learning (Lab)', 'AWS Certified Machine Learning Engineer – Associate (MLA-C01, Mixed)'],
    ],
    electronicsRegular: [
      ['VLSI', 'Siemens EDA ModelSim / Questa HDL Simulation Certificate (MCQ)', 'Lattice Semiconductor FPGA Design Fundamentals (MCQ)', 'ESSCI VLSI Design Engineer (NSQF, Theory)', 'Cadence Digital Design & Signoff Fundamentals Badge (MCQ)'],
      ['Embedded / IoT', 'ESSCI IoT Hardware Analyst (NSQF, MCQ)', 'ESSCI Embedded Software Engineer (NSQF, MCQ)', 'Siemens MindSphere Foundation (Industrial IoT Theory)', 'AWS Certified Developer – Associate (DVA-C02, MCQ)'],
      ['Edge AI', 'AWS Certified AI Practitioner (AIF-C01, MCQ)', 'Databricks Certified Machine Learning Associate (MCQ)', 'Intel Edge AI Certification — OpenVINO Toolkit (MCQ)', 'Databricks Certified Machine Learning Professional (MCQ)'],
      ['Comms / RF', 'Juniper JNCIA-Junos (MCQ)', 'CompTIA Network+ (N10-009, MCQ)', 'Nokia Bell Labs 5G Certification — Associate (MCQ)', 'Nokia Bell Labs 5G Certification — Professional (MCQ)'],
      ['Robotics', 'Universal Robots e-Series Core Track (Online, MCQ)', 'FANUC Certified Robot Operator-1 (MCQ + Simulation)', 'KUKA College Robot Operation Certificate (Theory)', 'AWS Certified Machine Learning Engineer – Associate (MLA-C01, MCQ)'],
      ['Software / AI', 'Python Institute PCEP — Entry-Level (MCQ)', 'Python Institute PCAP — Associate (MCQ)', 'AWS Certified Machine Learning Engineer – Associate (MLA-C01, MCQ)', 'Databricks Certified Machine Learning Professional (MCQ)'],
    ],
    mechPbl: [
      ['Smart Manufacturing', 'Siemens Solid Edge Certified Associate (Performance-Based)', 'Mastercam Associate Certification (CAM Hands-On)', 'SolidWorks CAM Professional (CSWP-CAM)', 'SME Additive Manufacturing Fundamentals Certification (CAM-F)'],
      ['Mechatronics', 'Siemens Mechatronic Systems Certification (SMSCP) Level 1', 'Siemens Mechatronic Systems Certification (SMSCP) Level 2', 'FANUC HandlingTool Operation & Programming (Lab)', 'ABB Robotics IRC5 Programming (Hands-On)'],
      ['Mechanical Design', 'Autodesk Certified User: Fusion 360 — Modelling', 'SolidWorks Simulation Associate — FEA (CSWA-Simulation)', 'Siemens NX Design Professional (Live Model Build)', 'PTC Creo Parametric Professional (Performance-Based)'],
      ['Thermal & Energy', 'COMSOL Heat Transfer Module Training Certificate (Hands-On)', 'SolidWorks Flow Simulation Professional (CSWP-Flow) — Hands-On', 'ISHRAE Certified Professional — HVAC Design (Hands-On Design)', 'AEE Certified Energy Manager (CEM)'],
      ['AI for Engineering', 'MathWorks Certified MATLAB Associate (Lab)', 'NVIDIA DLI Fundamentals of Deep Learning (Lab)', 'MathWorks Certified MATLAB Professional (Lab)', 'Altair Inspire Generative Design & Topology Optimization (Lab)'],
      ['Simulation / CAE', 'Altair HyperMesh Certified Associate (Hands-On)', 'Siemens Simcenter STAR-CCM+ CFD Certificate (Hands-On)', 'SIMULIA Abaqus Associate Certification (Lab)', 'Altair OptiStruct / HyperWorks Professional Certification (Lab)'],
    ],
    mechRegular: [
      ['Smart Manufacturing', 'Autodesk Certified User: Fusion 360', 'Siemens Solid Edge Certified Associate (MCQ + Modelling)', 'PTC ThingWorx Fundamentals (Industrial IoT, MCQ)', 'SME Certified Manufacturing Technologist (CMfgT, MCQ)'],
      ['Mechatronics', 'Festo Didactic Mechatronics Fundamentals Certificate (MCQ)', 'Siemens Mechatronic Systems Certification (SMSCP) Level 1', 'Universal Robots e-Series Core Track (Online, MCQ)', 'Siemens Mechatronic Systems Certification (SMSCP) Level 2'],
      ['Mechanical Design', 'Autodesk Certified User: Inventor (MCQ)', 'Capital Goods Skill Council — Designer Mechanical (NSQF)', 'SolidWorks Simulation Associate — FEA (CSWA-Simulation)', 'Autodesk Certified Professional: Inventor for Mechanical Design'],
      ['Thermal & Energy', 'ISHRAE Certified Professional — HVAC Fundamentals (MCQ)', 'Ansys Fluent Associate (Theory)', 'ASHRAE Certified HVAC Designer (CHD, MCQ)', 'AEE Certified Energy Manager (CEM, MCQ)'],
      ['AI for Engineering', 'MathWorks Certified MATLAB Associate (MCQ)', 'AWS Certified AI Practitioner (AIF-C01, MCQ)', 'Databricks Certified Machine Learning Associate (MCQ)', 'AWS Certified Machine Learning Engineer – Associate (MLA-C01, MCQ)'],
      ['Simulation / CAE', 'Hexagon MSC Nastran / Patran Associate (Theory)', 'Siemens Simcenter STAR-CCM+ Fundamentals Certificate (Theory)', 'Altair HyperMesh Certified Associate (MCQ + Workshop)', 'SolidWorks Simulation Professional (CSWP-Simulation)'],
    ],
    civilPbl: [
      ['Structural', 'Bentley STAAD.Pro Associate (Lab)', 'CSI SAP2000 Structural Analysis Certificate (Lab)', 'Trimble Tekla Structures Certified Modeler (Performance-Based)', 'MIDAS Civil / Gen Certified Engineer (Lab)'],
      ['Infrastructure', 'Esri ArcGIS Pro Foundation Certification (GIS Lab)', 'Autodesk Certified Professional: Civil 3D for Infrastructure Design (Lab)', 'Autodesk InfraWorks Certificate (Lab)', 'PTV Vissim Traffic Simulation Certificate (Lab)'],
      ['BIM / Digital', 'Autodesk Certified Professional: AutoCAD for Design and Drafting (Lab)', 'Autodesk Certified Professional: Revit for Mechanical Design (MEP, Lab)', 'Autodesk Construction Cloud — BIM Collaborate Certification (Lab)', 'RICS Certificate in Building Information Modelling (Project Management)'],
      ['Geotechnical', 'CSDCI Construction Laboratory & Field Technician (NSQF, Lab)', 'Seequent GeoStudio SLOPE/W Certificate (Lab)', 'Rocscience RS2 / Slide2 Certificate (Lab)', 'MIDAS GTS NX Certified Engineer (Lab)'],
      ['Construction Mgmt', 'AXELOS PRINCE2 Foundation (MCQ)', 'Procore Certified: Project Manager (Core Tools)', 'AXELOS PRINCE2 Practitioner (MCQ)', 'PMI Construction Professional (PMI-CP)'],
    ],
    civilRegular: [
      ['Structural', 'Trimble Tekla Structures Fundamentals (MCQ)', 'CSI SAFE Associate (MCQ + Theory)', 'CSI SAP2000 Associate (MCQ + Theory)', 'Trimble Tekla Structures Certified Modeler (MCQ + Modelling)'],
      ['Infrastructure', 'Esri ArcGIS Pro Foundation Certification (MCQ)', 'Bentley OpenFlows WaterGEMS Associate (MCQ)', 'Bentley OpenRoads Designer Associate (MCQ)', 'Autodesk Certified Professional: Civil 3D for Infrastructure Design (MCQ)'],
      ['BIM / Digital', 'Graphisoft Archicad BIM User Certification (MCQ)', 'Autodesk Certified Professional: AutoCAD for Design and Drafting (MCQ)', 'RICS Certificate in Building Information Modelling (MCQ + Assignments)', 'Autodesk Certified Professional: Revit for Architectural Design (MCQ)'],
      ['Geotechnical', 'CSDCI Construction Laboratory & Field Technician (NSQF)', 'Bentley PLAXIS 2D Fundamentals (MCQ + Workshop)', 'MIDAS GTS NX Associate (MCQ + Workshop)', 'Rocscience Slide2 / RS2 Associate (MCQ + Workshop)'],
      ['Construction Mgmt', 'Procore Certified: Project Manager (Core Tools, MCQ)', 'AXELOS PRINCE2 Foundation (MCQ)', 'Autodesk Construction Cloud — Build Certification (MCQ)', 'AXELOS PRINCE2 Practitioner (MCQ)'],
    ],
    biotechPbl: [
      ['Bioinformatics & AI Biology', 'LSSSDC Bioinformatics Associate / Analyst (NSQF)', 'QIAGEN CLC Genomics Workbench Certification', 'Illumina DRAGEN / BaseSpace Bioinformatics Certificate', 'Schrödinger Computational Drug Discovery Certificate'],
      ['Genomics, NGS & CRISPR', 'Thermo Fisher Ion Torrent NGS Fundamentals Certificate', 'Oxford Nanopore Sequencing Workflow Certificate (Lab)', 'IDT CRISPR Genome Editing Training Certificate', 'Cytiva Cell & Gene Therapy Manufacturing Training Certificate'],
      ['Synthetic Biology', 'Benchling Molecular Biology Suite Certification', 'IDT Gene Synthesis & Synthetic Biology Training Certificate', 'Thermo Fisher GeneArt Gene Synthesis & Cloning Certificate', 'LSSSDC Research Associate – Product Development (Biologics, NSQF)'],
      ['Bioprocessing & Biopharma Mfg', 'LSSSDC Production / Manufacturing Biologist (NSQF)', 'Sartorius Bioprocess Fundamentals Training Certificate', 'Merck M Lab Downstream Processing Certificate', 'Eppendorf Bioprocess Scale-Up Training Certificate'],
      ['Protein Engineering', 'Bio-Rad Protein Electrophoresis & Western Blotting Certificate', 'Cytiva ÄKTA Protein Purification Training Certificate (Lab)', 'Schrödinger Computational Antibody Engineering Certificate', 'Waters Protein Mass Spectrometry (LC-MS) Certified Analyst'],
      ['Clinical Research / Reg Affairs', 'LSSSDC Clinical Research Associate (NSQF)', 'Medidata Rave EDC Certification', 'Oracle Argus Safety (Pharmacovigilance) Certification', 'Veeva Vault RIM (Regulatory) Certification'],
    ],
    biotechRegular: [
      ['Bioinformatics & AI Biology', 'Illumina BaseSpace Sequence Hub Fundamentals (MCQ)', 'Agilent GeneSpring Bioinformatics Certificate (MCQ)', 'Schrödinger Introduction to Molecular Modeling Certificate (MCQ)', 'NVIDIA BioNeMo Developer (MCQ)'],
      ['Genomics, NGS & CRISPR', 'Oxford Nanopore Sequencing Fundamentals (Online, MCQ)', 'QIAGEN NGS & Sample Technologies Certificate (MCQ)', 'Synthego CRISPR Design Certificate (MCQ)', 'Thermo Fisher Gene Therapy Vector Pro (MCQ)'],
      ['Synthetic Biology', 'IDT Gene Synthesis Fundamentals (MCQ)', 'Thermo Fisher GeneArt Cloning Certificate (MCQ)', 'SnapGene Molecular Cloning Certification (MCQ)', 'LSSSDC Research Associate – Product Development (NSQF, MCQ)'],
      ['Bioprocessing & Biopharma Mfg', 'Sartorius Bioprocess Fundamentals (MCQ)', 'Merck Biotech Manufacturing (GMP, MCQ)', 'LSSSDC Quality Control Biologist (NSQF, MCQ)', 'Eppendorf Bioprocess Scale-Up Training Certificate (MCQ)'],
      ['Protein Engineering', 'Cytiva ÄKTA Chromatography Fundamentals (MCQ)', 'Agilent HPLC Protein Analysis Certificate (MCQ)', 'Schrödinger Computational Antibody Engineering Certificate (MCQ)', 'Waters Protein Mass Spectrometry (LC-MS) Certified Analyst (MCQ)'],
      ['Clinical Research / Reg Affairs', 'Parexel Academy Clinical Research Fundamentals (MCQ)', 'Medidata Rave EDC Certification (MCQ)', 'Oracle Argus Safety (Pharmacovigilance) Certification (MCQ)', 'Veeva Vault RIM (Regulatory) Certification (MCQ)'],
    ],
  };

  // Alternate certifications for one domain of one set, as [L0, L1, L2, L3].
  function alternatesFor(setKey, domainTitle) {
    const row = (ALTERNATES[setKey] || []).find((item) => item[0] === domainTitle);
    return row ? row.slice(1) : [];
  }

  const branchInfo = [
    { id: 'cse', label: 'CSE', name: 'Computer Science & Engineering', pbl: 'csePbl', regular: 'cseRegular' },
    { id: 'csit', label: 'CS&IT', name: 'Computer Science & Information Technology', pbl: 'csePbl', regular: 'cseRegular' },
    { id: 'aids', label: 'AI&DS', name: 'Artificial Intelligence & Data Science', pbl: 'csePbl', regular: 'cseRegular' },
    { id: 'ece', label: 'ECE', name: 'Electronics & Communication Engineering', pbl: 'electronicsPbl', regular: 'electronicsRegular' },
    { id: 'iot', label: 'IOT (CSE(IoT))', name: 'CSE (Internet of Things)', pbl: 'electronicsPbl', regular: 'electronicsRegular' },
    { id: 'eee', label: 'EEE', name: 'Electrical & Electronics Engineering', pbl: 'electronicsPbl', regular: 'electronicsRegular' },
    { id: 'mech', label: 'MECH', name: 'Mechanical Engineering', pbl: 'mechPbl', regular: 'mechRegular' },
    { id: 'civil', label: 'CIVIL', name: 'Civil Engineering', pbl: 'civilPbl', regular: 'civilRegular' },
    { id: 'biotech', label: 'BIOTECH', name: 'Biotechnology', pbl: 'biotechPbl', regular: 'biotechRegular', sourceIssue: true },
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
      <p class="text-sm text-slate-600">Showing <strong>${escapeHtml(mode.label)}</strong> certification ladders. At every level a student completes <strong>either one</strong> of the two certifications: the first is as listed in the <a class="font-semibold underline" href="${SOURCE_URL}" target="_blank" rel="noopener noreferrer">Y26 B.Tech portal</a>, the second is an added equivalent at the same level.</p>
      ${branch.sourceIssue ? '<p class="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-950"><strong>Not from the Y26 portal:</strong> The portal lists Mechanical Engineering pathways under Biotechnology, so they are not used here. The certifications below are biotechnology-specific ladders; please verify them with the department before treating them as final.</p>' : ''}
    `;

    cardsRoot.innerHTML = pathwaySet.map(([specialization, ...certifications]) => {
      const alternates = alternatesFor(mode.set, specialization);
      return `
      <article class="y25-path-card">
        <div class="mb-3 flex items-center justify-between gap-3">
          <h3 class="text-lg font-semibold text-slate-900">${escapeHtml(specialization)}</h3>
          <span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">L0–L3 · either one per level</span>
        </div>
        <ol class="space-y-2">
          ${certifications.map((certification, index) => {
            const level = LEVELS[index];
            const alternate = alternates[index];
            return `<li class="y25-level-row level-${index}">
              <span class="y25-level-chip">${level.level}<small>${level.year}</small></span>
              <span class="min-w-0 flex-1 text-sm font-medium leading-5 text-slate-800">
                <span class="block">${escapeHtml(certification)}</span>
                ${alternate ? `<span class="y25-or">or</span><span class="block">${escapeHtml(alternate)}</span>` : ''}
              </span>
            </li>`;
          }).join('')}
        </ol>
      </article>`;
    }).join('');
  }

  const nativeBranches = {
    cse: { group: 'cse', label: 'CSE' },
    ece: { group: 'electronics', label: 'ECE' },
    eee: { group: 'electronics', label: 'EEE' },
    me: { group: 'mech', label: 'MECH' },
    civil: { group: 'civil', label: 'CIVIL' },
    biotech: { group: 'biotech', label: 'BIOTECH', sourceIssue: true },
  };
  const nativeModes = Object.create(null);
  const modeNames = ['PBL · Trimester', 'Regular · Semester', 'LE · Semester'];

  function nativePathSet(branch, mode) {
    const group = nativeBranches[branch]?.group;
    const suffix = mode === modeNames[0] ? 'Pbl' : 'Regular';
    return SETS[`${group}${suffix}`] || [];
  }

  // Which Y26 pathway each native domain follows, by domain order.
  const ASSIGNMENTS = {
    cse: [1, 0, 3, 5, 2, 7, 4, 6],
    ece: [0, 0, 1, 3, 2, 0, 3, 4],
    eee: [1, 2, 3, 4, 0, 0, 3],
    me: [1, 3, 0, 2, 5, 3],
    civil: [2, 4, 2, 0, 2, 1],
    biotech: [0, 1, 2, 3, 4, 5],
  };
  const LEVEL_KEYS = ['L0', 'L1', 'L2', 'L3'];

  // Put the Y26 PBL certification (L0–L3) and its either/or alternate
  // (L0alt–L3alt) on every domain of every branch, so the journey cards,
  // domain table, roadmap, path picker and master index all agree.
  function applyPathwaysToBranches() {
    if (typeof BRANCHES === 'undefined') return;
    Object.entries(nativeBranches).forEach(([branchId, nativeBranch]) => {
      const branch = BRANCHES.find((item) => item.id === branchId);
      if (!branch) return;
      const setKey = `${nativeBranch.group}Pbl`;
      const pathways = SETS[setKey] || [];
      const assignments = ASSIGNMENTS[branchId] || [];
      branch.domains.forEach((domain, index) => {
        const pathway = pathways[assignments[index]];
        if (!pathway) return;
        const alternates = alternatesFor(setKey, pathway[0]);
        LEVEL_KEYS.forEach((level, levelIndex) => {
          domain[level] = pathway[levelIndex + 1];
          domain[`${level}alt`] = alternates[levelIndex] || '';
        });
      });
    });
  }

  // The page draws its first view before this file loads, so redraw that
  // view once the certifications above are in place.
  function redrawOpenView() {
    const hash = location.hash;
    if (hash === '#certpath') {
      if (typeof openCertPathPicker === 'function') openCertPathPicker(false);
    } else if (hash === '#masterindex') {
      if (typeof openMasterIndex === 'function') openMasterIndex(false);
    } else if (typeof chState !== 'undefined' && chState.branchId && typeof openBranch === 'function') {
      openBranch(chState.branchId, false);
    }
  }


  branchSelect.addEventListener('change', () => { selectedMode = ''; render(); });
  modeControls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-mode]');
    if (!button) return;
    selectedMode = button.dataset.mode;
    render();
  });
  section.querySelectorAll('[data-y25-source]').forEach((link) => { link.href = SOURCE_URL; });
  render();
  applyPathwaysToBranches();
  redrawOpenView();
})();
