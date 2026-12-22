// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
  name: 'Shaurya Rawat',
  role: 'AI Engineering — Agents, RAG & Applied ML',
  email: 'shauryarawat29@gmail.com',
  phone: '+91-8368817060',
  location: 'Delhi, India',
  tagline: 'I build AI engineering systems — agents, RAG pipelines, and applied ML that ships.',
  description:
    'Portfolio of Shaurya Rawat — B.Tech CSE (IoT) student at Amity University. Building AI engineering systems: RAG pipelines with zero-cost document Q&A (QueryDocs), applied ML with explainable phishing detection (PhishGuard), and AI-agent tooling with Model Context Protocol. Intern at Syphyr Pvt. Ltd. (May–Jul 2026), shipping PoC AI applications in Python — document triage, intent classification, data extraction. Open to AI / Agent Engineering roles.',
  status: 'Open to AI / Agent Engineering roles · Syphyr internship (May–Jul 2026)',
  social: [
    { label: 'GitHub', href: 'https://github.com/ShauryaRawat29' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/shaurya-rawat-8751922b5' },
    { label: 'Email', href: 'mailto:shauryarawat29@gmail.com' },
  ],
  locale: 'en',
} as const;

export const RESUME_PATH = '/resume/Shaurya-Rawat-Resume.docx';

export const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: RESUME_PATH },
] as const;