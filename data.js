// ============================================================
// PORTFOLIO DATA — ARMAN AHMED KHAN
// Edit this file whenever you want to update your details,
// add new projects, or attach your resume/photo later.
// ============================================================

const PORTFOLIO_DATA = {
  // 1. Identity & Bio
  name: "Arman Ahmed Khan",
  initials: "AK",
  brandText: "<Arman.ai />",
  cardSubtitle: "B.Tech CSE (AI) • Class of 2027",
  status: "Open to AI/ML & Software Engineering Roles (2027)",
  location: "Delhi, India",
  availability: "Open to Internships & Full-Time Roles",

  // Profile photo & Resume PDF (verified inside assets/)
  photoUrl: "assets/profile.jpeg",
  resumeUrl: "assets/resume.pdf",

  // Free Formspree endpoint — contact form delivers messages straight to your inbox
  formspreeEndpoint: "https://formspree.io/f/xzegwdyz",

  // Rotating titles in the Hero section
  roles: [
    "4th-Year B.Tech CSE (AI) Student",
    "Agentic AI & Hybrid RAG Builder",
    "Full-Stack & FastAPI Developer",
    "Oracle Certified Agentic AI Associate"
  ],

  // Short 1–2 line summary right under the Hero title
  tagline:
    "Final-year Computer Science (AI) undergraduate building grounded AI systems — from LangGraph hybrid-RAG document verification and NLP triage engines to live full-stack web apps.",

  // Mini badges shown inside the right-side hero card
  heroHighlights: [
    { label: "CGPA", value: "8.6 / 10" },
    { label: "AI Credential", value: "Oracle Agentic AI" },
    { label: "Cloud Backend", value: "SAP ABAP Cloud" },
    { label: "Live Demos", value: "3 Deployed Apps" }
  ],

  // Full custom About bio (written specifically for Arman — feel free to reuse on LinkedIn!)
  bioParagraphs: [
    "I'm Arman Ahmed Khan, a 4th-year B.Tech student specializing in Computer Science and Engineering (Artificial Intelligence) at GL Bajaj Institute of Technology and Management, affiliated with Dr. A.P.J. Abdul Kalam Technical University. I love building software where applied AI meets clean, dependable backend engineering.",
    "Most recently, I built ClaimLens AI — a live document verification app powered by LangGraph, hybrid dense + BM25 retrieval (RRF + reranking), and verbatim quote guardrails that lets users query insurance policies and leases in English, Hinglish, or Hindi with exact PDF line highlights. I've also deployed an NLP-powered civic grievance redressal portal with GIS hotspot clustering and read-only officer preview, a live AI-assisted inventory tracker on Vercel, and a multi-role healthcare helpdesk portal.",
    "Backed by Oracle's Agentic AI and SAP's ABAP Cloud Back-End Developer certifications — plus leadership experience captaining my college cricket team in inter-college competition — I'm actively looking for AI/ML, GenAI, Backend, or Full-Stack roles where I can ship reliable systems and keep growing."
  ],

  // 2. Contact & Social Links (phone intentionally kept hidden for privacy)
  email: "pathanarman111104@gmail.com",
  phone: "",
  showPhone: false,

  socials: {
    github: "https://github.com/Arman6394",
    linkedin: "https://www.linkedin.com/in/armankhan2406/",
    leetcode: "https://leetcode.com/u/ArmanKhan111104/"
  },

  // 3. Quick Stats Bar
  stats: [
    { value: "8.6 / 10", label: "Current CGPA" },
    { value: "4", label: "Featured Projects" },
    { value: "3", label: "Live Deployed Apps" },
    { value: "3", label: "Verified Certifications" }
  ],

  // 4. Education & Coursework
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering (Artificial Intelligence)",
      institution: "GL Bajaj Institute of Technology and Management",
      university: "Dr. A.P.J. Abdul Kalam Technical University",
      duration: "2023 – 2027",
      score: "CGPA: 8.6 / 10",
      location: "",
      details:
        "Final-year undergraduate specializing in Artificial Intelligence, combining core computer science foundations with hands-on AI/ML and full-stack software engineering."
    }
  ],

  coursework: [
    "Artificial Intelligence",
    "Object-Oriented Programming (OOPs)",
    "Data Analytics",
    "Cloud Computing",
    "Data Structures & Algorithms",
    "Machine Learning",
    "Natural Language Processing",
    "Database Management Systems",
    "Operating Systems",
    "Software Engineering",
    "Computer Networks"
  ],

  // 5. Skills (grounded in your actual GitHub repos, coursework & certifications)
  skills: [
    {
      category: "Languages",
      items: ["Python", "TypeScript", "Java", "SQL", "JavaScript", "HTML / CSS", "ABAP (Cloud)"]
    },
    {
      category: "AI, RAG & ML",
      items: ["LangGraph", "LangChain", "Hybrid RAG (BM25 + RRF)", "Sentence-Transformers", "PyTorch", "Scikit-learn", "NLP", "Agentic AI"]
    },
    {
      category: "Backend, Data & Infra",
      items: ["FastAPI", "Pydantic", "PyMuPDF", "SQLAlchemy", "Docker", "JSP / Servlets", "MySQL", "SQLite"]
    },
    {
      category: "Frontend & Tools",
      items: ["React 19", "Vite", "Tailwind CSS", "Recharts", "Streamlit", "Plotly", "OpenStreetMap", "Git & GitHub"]
    }
  ],

  // 6. Featured Projects (verified directly from your public GitHub repositories)
  projects: [
    {
      title: "ClaimLens AI",
      featured: true,
      category: "Agentic AI / RAG",
      metric: "100% Hit@1 • Live Demo",
      description:
        "Multilingual document verification web app for insurance policies, leases, and contracts. Ask questions in English, Hinglish, or Hindi and get grounded verdicts tied to exact highlighted lines inside the PDF — plus Policy X-Ray, side-by-side 2-doc comparison, a claim payout simulator, and a built-in RAG Eval Lab.",
      highlights: [
        "LangGraph StateGraph verification pipeline handling query normalization (English, Hinglish & Hindi), hybrid retrieval, evidence grading, one-time query rewrite retry, and verbatim quote checks.",
        "Hybrid retrieval engine merging dense vectors (TF-IDF/LSA default, optional all-MiniLM-L6-v2) with BM25Okapi keyword search via Reciprocal Rank Fusion (RRF) and a multi-signal reranker.",
        "PyMuPDF bounding-box extraction linking every citation directly to highlighted sentences on rendered PDF pages — plus abstention guardrails to refuse unsupported answers.",
        "Includes Policy X-Ray, 11-term side-by-side document comparison, rule-based Claim Payout Simulator, appeal email/checklist drafts, and PDF summary exports.",
        "Runs offline out of the box via extractive verification or connects optionally to Gemini, OpenAI, Groq, or local Ollama; packaged with Docker & docker-compose."
      ],
      benchmarks: [
        { label: "Hit@1 (Hybrid RRF)", value: "100%" },
        { label: "MRR", value: "1.00" },
        { label: "Quote Verified", value: "100%" },
        { label: "Verdict Acc.", value: "88–90%" }
      ],
      note: "Live demo runs on Render's free tier — first load after idle may take ~30 seconds.",
      tech: ["Python", "FastAPI", "LangGraph", "LangChain", "PyMuPDF", "BM25", "React 19", "TypeScript", "Tailwind CSS", "Docker"],
      github: "https://github.com/Arman6394/ClaimLens-AI",
      demo: "https://claimlens-ai-c1qa.onrender.com"
    },
    {
      title: "Civic AI Grievance Redressal Portal",
      category: "AI / ML",
      metric: "NLP • GIS • Live Demo",
      description:
        "End-to-end civic governance engine featuring multinomial ML departmental triage and SLA-based priority indexing, semantic deduplication via Sentence-Transformers (all-MiniLM-L6-v2), OpenStreetMap GIS hotspot clustering, automated SOP crew dispatch, and closed-loop citizen resolution verification.",
      highlights: [
        "Multinomial ML classification for automated departmental tagging and SLA-based priority indexing.",
        "Semantic deduplication using Sentence-Transformers (all-MiniLM-L6-v2) with cosine similarity (and SequenceMatcher fallback).",
        "Interactive OpenStreetMap GIS hotspot clustering visualizing incident concentration across wards.",
        "Automated SOP crew dispatch with real-time equipment requirements and closed-loop citizen verification.",
        "Public Read-Only Officer Dashboard preview with masked citizen contact details; ticket updates are protected behind authenticated Officer login via Streamlit Secrets."
      ],
      note: "Live on Streamlit Community Cloud — click 'View Dashboard (Read-Only)' on the Officer tab to explore analytics, charts, and the GIS map.",
      tech: ["Python", "FastAPI", "Scikit-learn", "Sentence-Transformers", "PyTorch", "Streamlit", "SQLAlchemy", "Plotly"],
      github: "https://github.com/Arman6394/civic-ai-grievance-portal",
      demo: "https://civic-ai-grievance-app-agzdirj5pwspbrygzwe6yn.streamlit.app/"
    },
    {
      title: "SmartShelf-AI",
      category: "Full-Stack AI",
      metric: "Live on Vercel",
      description:
        "AI-powered inventory management platform built for real-time stock and expiration tracking, automated expiration-risk flagging, and secure role-based access control for Admin and Staff workflows.",
      highlights: [
        "Real-time monitoring of inventory stock levels and product expiration dates.",
        "AI expiration-risk analysis that automatically flags items approaching expiry.",
        "Role-based access control with secure login flows for Admin and Staff roles.",
        "Full-stack architecture pairing a React + Vite frontend with a FastAPI + MySQL backend.",
        "Deployed live and accessible via Vercel."
      ],
      tech: ["React", "Vite", "FastAPI", "Python", "MySQL", "JavaScript"],
      github: "https://github.com/Arman6394/SmartShelf-AI",
      demo: "https://smart-shelf-ai-pi.vercel.app"
    },
    {
      title: "HealthDesk — Healthcare Helpdesk Portal",
      category: "Full-Stack",
      metric: "Multi-Role RBAC",
      description:
        "Role-based healthcare management portal with dedicated Patient, Staff, and Admin dashboards supporting automated appointment booking, smart departmental complaint ticket routing, real-time live chat, and PDF prescription generation.",
      highlights: [
        "Dedicated role-based dashboards tailored for Patients, Support Staff, and Administrators.",
        "Automated appointment booking and end-to-end complaint ticket status tracking.",
        "Smart departmental routing assigning incoming inquiries to the right hospital team.",
        "Real-time live chat support and PDF prescription generation for staff workflows.",
        "Built with Java (JSP/Servlets) and MySQL for structured account and ticket management."
      ],
      tech: ["Java", "JSP / Servlets", "MySQL", "HTML"],
      github: "https://github.com/Arman6394/HealthcareHelpdeskproj",
      demo: ""
    }
  ],

  // 7. Verified Certifications (Oracle & CodeWithHarry PDFs verified inside certificates/)
  certifications: [
    {
      title: "Agentic AI Certified Foundations Associate",
      issuer: "Oracle University",
      date: "Dec 2026 • Valid until Dec 2028",
      credentialId: "333877664AAI26OFA",
      link: "certificates/oracle-agentic-ai.pdf"
    },
    {
      title: "SAP Certified - Back-End Developer - ABAP Cloud",
      issuer: "SAP",
      date: "Dec 2026 • Valid until Dec 2027",
      credentialId: "",
      link: "https://www.credly.com/badges/1d6ee45e-a95a-4a01-83f8-fe7efeca5879"
    },
    {
      title: "Complete 2026 Python Bootcamp: Learn Python from Scratch",
      issuer: "CodeWithHarry",
      date: "Dec 2026",
      credentialId: "CWH-COMPLETE-PYTHON-BOOTCAMP-LEARN-PYTHON-FROM-SCRATCH-YFHY8R41",
      link: "certificates/codewithharry-pyt.pdf"
    }
  ],

  // 8. Leadership & Extracurriculars
  experience: [
    {
      role: "Team Captain — College Cricket Team",
      organization: "GL Bajaj Institute of Technology and Management",
      duration: "Inter-College Competition",
      points: [
        "Captained the college cricket team in inter-college competition, owning match strategy, player rotations, and on-field decision-making.",
        "Coordinated squad preparation and communication under high-pressure game situations, fostering teamwork and accountability."
      ]
    }
  ]
};
