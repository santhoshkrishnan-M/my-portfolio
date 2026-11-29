// All portfolio content lives here — edit this file to update the site.

export const profile = {
  firstName: 'SANTHOSH',
  lastName: 'KRISHNAN M',
  fullName: 'Santhosh Krishnan M',
  role: 'Aspiring Cybersecurity Professional',
  handle: 'santhoshkrishnan-M',
  location: 'Coimbatore, Tamil Nadu',
  email: 'santhoshkrishnan256@gmail.com',
  linkedin: 'https://linkedin.com/in/santhosh-krishnan-m',
  github: 'https://github.com/santhoshkrishnan-M',
  rotating: ['Cybersecurity Professional', 'Threat Analyst', 'Python Developer', 'Automation Builder'],
  about:
    'Aspiring cybersecurity professional with hands-on experience in Python, penetration testing, and threat analysis. Skilled in leveraging testing tools and data management techniques to identify vulnerabilities and strengthen system security. Eager to contribute innovative solutions in a dynamic tech environment while continuously expanding expertise in emerging security challenges.'
};

export const stats = [
  { value: 5, suffix: '', label: 'Projects built' },
  { value: 6, suffix: '', label: 'Certifications' },
  { value: 4, suffix: '', label: 'Awards & finals' },
  { value: 87, suffix: '%', label: 'HSC score' }
];

export const projects = [
  {
    name: 'TANDEX V3',
    subtitle: 'Automotive Multi-Agent Supply Chain Control Tower',
    featured: true,
    description:
      'A multi-agent workflow concept for monitoring automotive supply-chain disruptions. It coordinates procurement, inventory, production and logistics agents, uses a knowledge graph to trace supplier risks, and validates proposed decisions.',
    tech: ['SNS Agent Workbench', 'Workflow Automation', 'NetworkX', 'Python / Code Nodes']
  },
  {
    name: 'FINORA',
    subtitle: 'Multilingual AI Fintech Assistant',
    description:
      'A fintech application concept supporting multiple Indian languages, with expense tracking, financial assistance and stock-market information.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'SQLite', 'Recharts', 'Gemini API', 'Kite Connect API']
  },
  {
    name: 'CISSE',
    subtitle: 'Research Paper RAG System',
    description:
      'A research-paper question-answering prototype that retrieves relevant passages with semantic and keyword search, so answers stay grounded in the source documents.',
    tech: ['Python', 'Google Colab', 'BGE-M3', 'ChromaDB', 'BM25', 'Streamlit', 'Flan-T5']
  },
  {
    name: 'KEYBOARD EVENT LOGGER',
    subtitle: 'Security Demonstration',
    description:
      'A controlled demonstration of how keyboard-event capture and input-monitoring mechanisms work, restricted to authorized testing environments.',
    tech: ['Python', 'pynput']
  }
];

export const skillGroups = [
  { title: 'Security', items: ['Penetration Testing Concepts', 'Wireshark (Beginner)', 'Burp Suite (Beginner)'] },
  { title: 'Programming', items: ['Python', 'C', 'Basic Backend Integration'] },
  { title: 'Tools', items: ['GitHub', 'n8n (Automation)', 'Canva'] },
  { title: 'Strengths', items: ['Problem Solving', 'Team Collaboration & Presentation', 'Hackathon & Ideathon Participation'] }
];

export const marquee = [
  'Python', 'Penetration Testing', 'Wireshark', 'Burp Suite', 'C', 'GitHub', 'n8n', 'Threat Analysis',
  'Automation', 'RAG Systems', 'Multi-Agent Workflows', 'Canva'
];

export const achievements = [
  { title: '2nd Prize — Paper Presentation', detail: 'Karpagam Academy of Higher Education, Coimbatore.' },
  { title: 'Winner — Paper Presentations', detail: 'Won two paper presentation competitions, showing strong research and presentation skills.' },
  { title: 'Finalist — Code Cubicle 5.0', detail: 'Hackathon by Geek Room at Microsoft, Bangalore.' },
  { title: '2nd Prize — Ideathon', detail: 'Presented an innovative technical solution.' }
];

export const certificates = [
  { name: 'Advanced Cyber Security and Ethical Hacking', issuer: 'GUVI' },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco' },
  { name: 'Ethical Hacking: Introduction to Ethical Hacking', issuer: 'LinkedIn Learning · CompTIA Authorized' },
  { name: 'Enterprise Design Thinking Practitioner', issuer: 'IBM' },
  { name: 'Blockchain Fundamentals', issuer: 'Certification' },
  { name: 'Artificial Intelligence Fundamentals', issuer: 'Certification' }
];

export const education = [
  { period: '2024 — 2028', title: 'B.E. Computer Science and Engineering', place: 'SNS College of Technology' },
  { period: '2023 — 2024', title: 'HSC — 87%', place: 'KV Matric. Hr. Sec. School' },
  { period: '2021 — 2022', title: 'SSLC — 84%', place: 'KV Matric. Hr. Sec. School' }
];

export const activities = [
  'Organized technical boot camps and events, contributing to peer learning initiatives.',
  'Youth Red Cross (YRC) Events Organizer — coordinated and managed social service activities.'
];
