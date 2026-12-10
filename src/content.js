const content = {
  profile: {
    name: "Rahul Ranjan",
    title: "PhD Researcher | AI/ML Engineer",
    affiliationLine1: "Biomedical Signal Processing & Digital Health",
    affiliationLine2: "Monash University",
    lastUpdated: "December 2026",
    quickFacts: [
      {
        label: "Focus",
        value: "AI for Health Informatics",
        detail: "Biomedical signals & contactless monitoring",
      },
      {
        label: "Funding",
        value: "2 Competitive Scholarships",
        detail: "Fully funded PhD",
      },
      {
        label: "Publications",
        value: "3 Peer-Reviewed",
        detail: "Journal + 2 IEEE conferences",
      },
    ],
    portrait: "/profile.avif",
    contacts: {
      email: "rahul.ranjan@monash.edu",
      phone: "+61435844977",
      phoneDisplay: "+61 435 844 977",
      linkedin: "https://linkedin.com/in/rahul-ranjan-ecse",
      github: "https://github.com/rahul201722",
      scholar:
        "https://scholar.google.com.au/citations?view_op=list_works&hl=en&user=19aEdVcAAAAJ",
      cv: "https://drive.google.com/file/d/1IZk01dcyYkiuvMesBY7EVMnEmGs3kZZK/view?usp=sharing",
      researchSummary: "",
    },
  },
  navLinks: [
    { label: "About & Contact", href: "#about" },
    { label: "Research & Publications", href: "#research" },
    { label: "Experience", href: "#experience" },
  ],
  about: {
    blurb: [
      "I am a PhD researcher in Electrical and Computer Systems Engineering at Monash University, and a Master of Artificial Intelligence graduate.",
      "My research develops robust AI systems for biomedical signal processing and non-invasive health monitoring, with a focus on extracting vital signs from PPG, rPPG, and video data.",
      "My work spans motion-artifact handling, temporal neural networks, computer vision, and clinically meaningful evaluation for real-world digital health.",
      "Alongside academic research, I bring industry experience in software development, predictive analytics, database infrastructure, and reproducible technical workflows.",
    ],
    highlights: [
      "AI/ML for biomedical signal processing and digital health",
      "Contactless vital signs from PPG, rPPG, and video",
      "Motion-artifact handling for real-world monitoring",
      "Temporal neural networks and computer vision",
      "Clinically meaningful evaluation of health models",
    ],
    updates: [
      {
        date: "March 2026",
        text: "Began PhD research in Electrical & Computer Systems Engineering at Monash University.",
      },
      {
        date: "December 2025",
        text: "Completed Master of Artificial Intelligence at Monash University.",
      },
      {
        date: "November 2025",
        text: "VITAL Net paper accepted at IEEE Applied Sensing Conference 2026.",
      },
      {
        date: "May 2025",
        text: "Published journal paper on blood pressure estimation in Journal of Medical Systems.",
      },
    ],
    techStack: [
      {
        title: "Biomedical Signal Processing",
        items: [
          "Physiological Signals",
          "PPG",
          "rPPG",
          "Motion Artifact Handling",
          "Signal Filtering",
          "Signal Reconstruction",
          "Spectral Analysis",
          "Radar Signal Processing",
        ],
      },
      {
        title: "Machine Learning & Deep Learning",
        items: [
          "PyTorch",
          "TensorFlow",
          "Scikit-learn",
          "Keras",
          "XGBoost",
          "CNNs",
          "Temporal Neural Networks",
          "Transformers",
          "Self-Attention",
          "Anomaly Detection",
        ],
      },
      {
        title: "Computer Vision & Vital Signs",
        items: [
          "OpenCV",
          "Computer Vision",
          "Smartphone Video",
          "Contactless Monitoring",
          "Heart Rate Estimation",
          "SpO₂ Estimation",
          "Blood Pressure Estimation",
        ],
      },
      {
        title: "Programming & Data",
        items: [
          "Python",
          "SQL",
          "Bash",
          "C++",
          "MATLAB",
          "R",
          "Java",
          "NumPy",
          "Pandas",
          "Matplotlib",
        ],
      },
      {
        title: "Clinical Evaluation & Edge AI",
        items: [
          "Clinical Evaluation",
          "AAMI/BHS Standards",
          "CoreML",
          "ONNX",
          "TensorFlow Lite",
          "Model Quantization",
          "Swift",
        ],
      },
      {
        title: "Tools & Infrastructure",
        items: [
          "PostgreSQL",
          "Docker",
          "Git",
          "LaTeX",
          "MongoDB",
          "ETL Pipelines",
          "Confluence",
          "Jira",
        ],
      },
    ],
    education: [
      {
        degree: "PhD, Electrical & Computer Systems Engineering (ECSE)",
        school: "Monash University, Melbourne, Australia",
        years: "2026–2029",
      },
      {
        degree: "Master of Artificial Intelligence",
        school: "Monash University, Melbourne, Australia",
        years: "2023–2025",
      },
      {
        degree:
          "M.Sc. (Hons.) Physics; B.E. (Hons.) Electronics & Instrumentation",
        school:
          "Birla Institute of Technology and Science (BITS), Pilani, India",
        years: "2017–2022",
        thesis: "Monte Carlo Simulations of Phase Transitions in Ising Models",
      },
    ],
    awards: [
      {
        title: "Monash Research Scholarship",
        detail: "Electrical and Computer Systems Engineering — Fully funded PhD",
        year: "2026–2029",
      },
      {
        title: "Faculty of Engineering International Postgraduate Research Scholarship",
        detail: "FEIPRS — Competitive international award",
        year: "2026–2029",
      },
      {
        title: "The Duke of Edinburgh's International Award",
        detail: "Silver",
        year: "2015",
      },
    ],
    collaboration: {
      goals: [
        "Clinical and translational partnerships for mobile vital sign validation",
        "Industry collaborations for on-device deployment and productization",
        "Cross-disciplinary research on robust biomedical signal processing",
      ],
      offerings: [
        "End-to-end rPPG/PPG pipelines (data → model → evaluation)",
        "Clinical-grade evaluation aligned to AAMI/BHS standards",
        "Edge-optimized deployment on mobile NPUs (CoreML/ONNX)",
      ],
      availability: "Open to collaborations and grant partnerships in 2026.",
    },
    fundingReady: {
      outcomes: [
        "95%+ HR accuracy on mobile rPPG in real-world conditions",
        "<5 mmHg BP MAE aligned with AAMI/BHS criteria",
        "Reproducible evaluation scripts and deployment-ready checkpoints",
      ],
      capabilities: [
        "Robust signal processing + deep learning fusion",
        "Edge inference optimization (quantization, distillation)",
        "Clinical validation pipeline and reporting",
      ],
    },
  },
  researchInterests: [
    "AI and deep learning for biomedical signal processing and health informatics",
    "Contactless vital sign monitoring from PPG, rPPG, and smartphone video",
    "Robust physiological signal pipelines and motion-artifact handling",
    "Temporal neural networks and computer vision for digital health",
    "Clinically meaningful evaluation of non-invasive health monitoring systems",
  ],
  researchTracks: [
    {
      title: "Radar Signal Intelligence",
      description:
        "Reconstructing, denoising, and cleaning noisy or incomplete radar signals with machine learning and deep learning for more reliable sensing.",
      tags: ["Radar sensing", "Signal reconstruction", "ML/DL denoising"],
      accent: "violet",
    },
    {
      title: "Mobile Health Sensing",
      description:
        "Estimating HR, SpO₂, and BP from smartphone video through robust rPPG pipelines, physiological signal processing, and edge-ready models.",
      tags: ["rPPG", "Clinical validation", "Edge AI"],
      accent: "teal",
    },
  ],
  researchMethods: [
    {
      title: "Signal processing",
      items: ["Filtering", "Denoising", "Reconstruction", "Spectral analysis"],
    },
    {
      title: "Machine learning",
      items: ["CNNs", "Transformers", "LSTM", "Random Forest", "XGBoost"],
    },
    {
      title: "Sensing applications",
      items: ["Radar sensing", "Mobile health", "Vital signs", "Predictive maintenance"],
    },
  ],
  researchFigures: [
    {
      src: "/paper_1_architecture.avif",
      alt: "Architecture diagram for Paper 1",
      caption:
        "Paper 1 architecture: PPG → vPPG/aPPG, ResNet-50 backbone with multi-head attention for HR/BP outputs.",
      width: 1600,
      height: 750,
    },
    {
      src: "/paper_2_architecture.avif",
      alt: "Architecture diagram for Paper 2",
      caption:
        "Paper 2 architecture: rPPG video pipeline with hybrid signal processing + deep model heads for SpO₂ and heart rate.",
      width: 1600,
      height: 436,
    },
  ],
  researchGroups: [
    {
      id: "peer-reviewed",
      label: "Peer-reviewed publications",
      description: "Published and formally accepted research outputs.",
      collection: "publications",
    },
    {
      id: "research-in-progress",
      label: "Research in progress",
      description: "Manuscripts currently under peer review.",
      collection: "researchInProgress",
    },
  ],
  publications: [
    {
      group: "peer-reviewed",
      title:
        "Evolving Blood Pressure Estimation: From Feature Analysis to Image-Based Deep Learning Models",
      authors: "Roha, V. S., Ranjan, R., & Yuce, M. R.",
      venue: "Journal of Medical Systems, Springer Nature, 49(1), 97 (2025)",
      doi: "10.1007/s10916-025-02228-6",
      link: "https://link.springer.com/article/10.1007/s10916-025-02228-6",
      publisher: "Springer Nature",
      blurb:
        "Introduces IMCA-PPG, an image-based multimodal framework that converts single-site PPG into PPG/vPPG/aPPG visual streams, extracts embeddings with ResNet-50, and fuses them with multi-head cross-attention for cuffless BP estimation.",
      plainLanguageImpact:
        "Reliable cuffless BP estimation from one sensor makes continuous cardiovascular monitoring more practical for mobile and remote care.",
      keyResults: [
        "Validated across three datasets (PTT-PPG, Cabrini, MIMIC-II) with strong cross-dataset generalization.",
        "Meets AAMI requirements (mean error <=5 mmHg, standard deviation <=8 mmHg).",
        "Achieves BHS Grade A performance across key evaluations, supporting clinical viability.",
      ],
      citationBibtex: `@article{roha2025evolving,
  title={Evolving Blood Pressure Estimation: From Feature Analysis to Image-Based Deep Learning Models},
  author={Roha, Venkat Sai and Ranjan, Rahul and Yuce, Mehmet Rasit},
  journal={Journal of Medical Systems},
  volume={49},
  number={1},
  pages={97},
  year={2025},
  publisher={Springer Nature},
  doi={10.1007/s10916-025-02228-6}
}`,
    },
    {
      group: "peer-reviewed",
      title:
        "VITAL Net: A Hybrid Framework for SpO₂ and HR Estimation Using Smartphone rPPG Video",
      authors: "Ranjan, Rahul; Roha, Vishal Singh; Yuce, Mehmet Rasit",
      venue: "2026 IEEE Applied Sensing Conference (APSCON), 1-4",
      doi: "10.1109/APSCON68325.2026.11497932",
      link: "https://ieeexplore.ieee.org/abstract/document/11497932",
      arxiv: "",
      availableOnRequest: true,
      blurb:
        "Presents a unified smartphone-video pipeline for contactless SpO₂ and HR estimation by combining physiology-aware Ratio-of-Ratios features with hybrid ensemble and CNN modeling.",
      plainLanguageImpact:
        "Turns a standard smartphone camera into a low-cost vital-sign monitor for settings where wearables or clinical devices are not always available.",
      keyResults: [
        "On contactless facial video: correlation 0.80 for SpO₂ and 0.92 for HR; RMSE 0.76 (SpO₂) and 4.25 (HR).",
        "Custom dataset: 11 participants, 4 activity phases (baseline, cycling, handgrip, breath-hold), with synchronized clinical ground truth.",
        "Fast inference for edge use: ~4.33 ms/sample for SpO₂ and ~6 ms/sample for HR.",
      ],
      citationBibtex: `@INPROCEEDINGS{11497932,
  author={Ranjan, Rahul and Roha, Vishal Singh and Yuce, Mehmet Rasit},
  booktitle={2026 IEEE Applied Sensing Conference (APSCON)},
  title={VITAL Net: A Hybrid Framework for SpO2 and HR Estimation Using Smartphone rPPG Video},
  year={2026},
  pages={1-4},
  keywords={Contacts;Filtering;Band-pass filters;Circuits and systems;Active filters;Central Processing Unit;Filters;MIMICs;Millimeter wave integrated circuits;Monolithic integrated circuits;Blood Oxygen Saturation;Heart Rate;Remote Photoplethysmography;Machine Learning;Smartphone Sensing},
  doi={10.1109/APSCON68325.2026.11497932}
}`,
    },
    {
      group: "peer-reviewed",
      title:
        "A Human-Centric Transfer Learning Framework for Multi-Dataset Contactless Blood Pressure Assessment Using Smartphone Facial Video",
      authors: "Ranjan, Rahul; Roha, Vishal Singh; Yuce, Mehmet Rasit",
      venue: "2026 IEEE International Conference on Systems, Man, and Cybernetics (SMC), 3582-3589",
      link: "https://ieeexplore.ieee.org/document/11788556",
      doi: "10.1109/SMC63593.2026.11788556",
      blurb:
        "Introduces a human-centric transfer-learning framework for contactless blood-pressure assessment across multiple datasets using smartphone facial video.",
      plainLanguageImpact:
        "Supports more robust and transferable blood-pressure assessment across diverse datasets and users.",
      availableOnRequest: true,
      citationBibtex: `@INPROCEEDINGS{11788556,
  author={Ranjan, Rahul and Roha, Vishal Singh and Yuce, Mehmet Rasit},
  booktitle={2026 IEEE International Conference on Systems, Man, and Cybernetics (SMC)},
  title={A Human-Centric Transfer Learning Framework for Multi-Dataset Contactless Blood Pressure Assessment Using Smartphone Facial Video},
  year={2026},
  volume={},
  number={},
  pages={3582-3589},
  keywords={Smart phones;Aging;Printing;Modeling;Videos;Learning (artificial intelligence);Equations;Filtering;Morphology;Timing;Contactless Cardiovascular Monitoring;Machine Learning;Remote Photoplethysmography;Smartphone-based Monitoring;Transfer learning},
  doi={10.1109/SMC63593.2026.11788556}
}`,
    },
  ],
  researchInProgress: [
    {
      group: "research-in-progress",
      status: "under-review",
      title: "Additional manuscripts under review",
      authors: "Rahul Ranjan and collaborators",
      venue: "Peer-reviewed journals and conferences",
      blurb:
        "Four additional manuscripts are currently under review in peer-reviewed journals and conferences.",
      plainLanguageImpact:
        "Ongoing work extends the research program in AI, signal processing, and mobile health.",
      availableOnRequest: false,
    },
  ],
  projectGroups: [
    {
      id: "research",
      label: "Research projects",
      description: "Applied AI and signal-processing work across health and sensing.",
    },
    {
      id: "industry",
      label: "Industry projects",
      description: "Production-oriented data, automation, and predictive-maintenance work.",
    },
  ],
  caseStudies: [
    {
      title: "Case Study 1: Single-Site Cuffless BP Estimation (IMCA-PPG)",
      context: "Journal of Medical Systems (Springer Nature, 2025)",
      problem:
        "Conventional cuffless BP methods often depend on multi-sensor setups (e.g., ECG+PPG), which increase hardware complexity and reduce robustness in real-world monitoring.",
      approach: [
        "Derived PPG, vPPG, and aPPG image representations from single-site PPG.",
        "Used ResNet-50 embeddings and multi-head cross-attention fusion to capture cross-modal dependencies.",
        "Benchmarked with strict clinical metrics and across heterogeneous datasets.",
      ],
      results: [
        "Generalized across PTT-PPG, Cabrini, and MIMIC-II cohorts.",
        "Satisfied AAMI thresholds for BP estimation error and variance.",
        "Achieved strong BHS grading outcomes, including Grade A in core settings.",
      ],
      practicalImpact:
        "Enables clinically aligned BP estimation with less hardware burden, improving scalability for remote and continuous monitoring.",
      assets: [
        { label: "Read Paper", href: "https://link.springer.com/article/10.1007/s10916-025-02228-6" },
        { label: "DOI", href: "https://doi.org/10.1007/s10916-025-02228-6" },
        { label: "Request 1-page summary", href: "mailto:rahulrkm0038@gmail.com?subject=Request%20for%201-page%20summary%20(IMCA-PPG)" },
      ],
    },
    {
      title: "Case Study 2: Contactless SpO₂ + HR from Smartphone Video (VITAL Net)",
      context: "IEEE Applied Sensing Conference (2026)",
      problem:
        "Contact-based pulse oximeters and wearables can degrade under movement, poor contact, and long-duration use; we needed a camera-only alternative that remains practical.",
      approach: [
        "Extracted forehead ROI rPPG from smartphone video and applied physiological preprocessing.",
        "Used RF+GB+RidgeCV ensemble for HR and OR+multi-channel CNN fusion for SpO₂.",
        "Evaluated across induced physiological changes (exercise and breath-hold) with synchronized clinical references.",
      ],
      results: [
        "Contactless face ROI: R=0.80 (SpO₂), R=0.92 (HR), RMSE=0.76 (SpO₂), RMSE=4.25 (HR).",
        "Improved MAE versus prior baselines and maintained low bias in Bland-Altman analysis.",
        "Edge-ready inference times: 4.33 ms/sample for SpO₂ and 6 ms/sample for HR.",
      ],
      practicalImpact:
        "Supports affordable, contactless vital-sign screening using commodity smartphones, including in low-resource and remote contexts.",
      assets: [
        { label: "Request Manuscript", href: "mailto:rahulrkm0038@gmail.com?subject=Request%20for%20VITAL%20Net%20manuscript" },
        { label: "Request 1-page summary", href: "mailto:rahulrkm0038@gmail.com?subject=Request%20for%201-page%20summary%20(VITAL%20Net)" },
      ],
    },
  ],
  experience: [
    {
      category: "Teaching",
      role: "Teaching Assistant",
      org: "Monash University, Melbourne, Australia",
      period: "Semester 2, 2026",
      details: [
        "Teaching Assistant for ECE3121 — Engineering Electromagnetics.",
      ],
    },
    {
      category: "Academic research",
      role: "Graduate Researcher (AI & Mobile Health)",
      org: "Monash University, Melbourne, Australia",
      period: "2024–Jan 2026",
      details: [
        "Developed hybrid deep learning pipelines using CNNs, Transformers, and PyTorch, alongside rPPG and filtering algorithms for mobile health sensing.",
        "Mentored junior research collaborators on deep learning environments, clean Python and PyTorch code, and reproducible ablation studies.",
        "Authored and co-authored research papers in the Journal of Medical Systems and IEEE Applied Sensing Conference, and presented complex technical findings.",
        "Processed and annotated 50,000+ vital-sign video samples, creating structured, documented datasets for team-wide research projects.",
      ],
    },
    {
      category: "Industry",
      role: "Information Technology Officer",
      org: "Aglow Engineers, Kolkata",
      period: "Jun 2022–Feb 2023",
      details: [
        "Migrated legacy manual operational records to centralized PostgreSQL/SQL infrastructure, designing clean relational schemas and optimized queries.",
        "Automated operational workflows with Python scripts and created user guides and technical documentation for cross-functional stakeholders.",
        "Developed LSTM and Random Forest models in Python to predict system vulnerabilities, reducing operational downtime by 22%.",
      ],
    },
    {
      category: "Industry",
      role: "Software Intern",
      org: "Centre for Railway Information Systems (CRIS), New Delhi",
      period: "Jan 2022–May 2022",
      details: [
        "Developed XGBoost anomaly-detection pipelines in Python to predict railway asset failures with 94% accuracy.",
        "Queried, cleaned, and preprocessed large time-series sensor datasets from WISE databases, documenting ETL pipelines for long-term maintainability.",
      ],
    },
    {
      category: "Industry",
      role: "Software Development Intern",
      org: "Xilinx (now AMD), Hyderabad — Timing Team, Device Capture Group",
      period: "Aug 2021–Dec 2021",
      details: [
        'Engineered the "Data Flow Synchronicity Checker" in Python and Bash for automated hash verification of device capture files.',
        "Created structured Confluence documentation with collapsible tables, streamlining knowledge sharing and onboarding workflows for 25+ design engineers.",
      ],
    },
  ],
  projects: [
    {
      group: "research",
      title: "Vital Sign Monitoring (Mobile)",
      subtitle: "Computer Vision · PyTorch · ResNet + Attention",
      summary:
        "Converted single-sensor PPG into visual representations (PPG, vPPG, aPPG) and trained ResNet-50 with multi-head attention to estimate HR/BP on-device; aligned outputs to clinical AAMI/BHS standards.",
      details: [
        "Built end-to-end pipeline from raw PPG to vPPG/aPPG transformations with reproducible preprocessing.",
        "Trained on A40 GPUs with augmentations for motion/illumination noise; validated against AAMI/BHS clinical thresholds.",
        "Delivered mobile-ready checkpoints plus evaluation scripts for clinician partners.",
      ],
    },
    {
      group: "industry",
      title: "Predictive Maintenance for Rail",
      subtitle: "XGBoost · Time-series features · SQL",
      summary:
        "Engineered rolling/lag features and deployed XGBoost models with drift checks and retraining cadence; reduced unplanned downtime 18–22% and delivered 48-hour lead time on failures.",
      details: [
        "Added rolling statistics and lag features over telemetry feeds.",
        "Set up drift monitoring and monthly retraining cadence; automated SMTP/Slack alerts for top risk assets.",
        "Delivered dashboards and downtime reduction reports to 50+ stakeholders.",
      ],
    },
    {
      group: "industry",
      title: "Data Flow Synchronicity Checker",
      subtitle: "Python · Hashing · Automation",
      summary:
        "Automated file integrity checks across multi-repo FPGA verification flows using SHA-256, manifest diffs, and cron-based scheduling; shipped email digests for mismatches to keep teams in sync.",
      details: [
        "Computed SHA-256 checksums against Artifactory/Perforce manifests to catch drift across repos.",
        "Cron-based nightly runs with mismatch digests emailed to verification engineers.",
        "Improved verification workflow efficiency ~30% by eliminating manual sync checks.",
      ],
    },
  ],
};

export default content;
