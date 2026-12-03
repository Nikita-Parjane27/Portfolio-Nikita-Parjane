import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  FolderGit2,
  GitBranch,
  Github,
  Layers,
  Linkedin,
  Mail,
  Send,
  Server,
  ShieldCheck,
  Star,
  Terminal,
  X
} from 'lucide-react';
import Hero3DCanvas from './components/Hero3DCanvas';
import PortfolioAssistant from './components/PortfolioAssistant';

// Paste your free Web3Forms access key here for instant in-page submissions
const WEB3FORMS_ACCESS_KEY = '7192cfda-e232-4a50-85e3-391a9be8230a';

function Reveal({ children, delay = 0, className = '' }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        } ${className}`}
    >
      {children}
    </div>
  );
}

const PROJECTS = [
  {
    id: 'pragyan-ai',
    num: '01',
    title: 'PRAGYAN AI',
    subtitle: 'Multi-Format AI Summarization & Sentiment Engine',
    category: 'AI & Full-Stack',
    screenshot: '', // Set to '/projects/pragyan.png' once screenshot is added
    accent: 'from-orange-500/20 via-amber-500/10 to-zinc-900',
    tags: ['React', 'Flask', 'Python', 'PostgreSQL', 'Generative AI'],
    liveUrl: 'https://pragyan-ai-summarizer.netlify.app/',
    githubUrl: 'https://github.com/Nikita-Parjane27/Pragyan-AI-Summarization',
    description:
      'An AI-powered multi-format summarization and sentiment analysis platform built with React, Flask, and Generative AI models to extract structured insights from text, documents, images, audio, video, and Excel sheets in real time.',
    highlights: [
      'Unified multi-modal ingestion pipeline supporting PDF, DOCX, XLSX, audio, and image inputs',
      'Real-time sentiment scoring and executive key-point extraction via REST APIs',
      'Persistent analysis history and exportable reports backed by PostgreSQL'
    ],
    architecture: ['Client (React + Vite)', 'Flask Inference API', 'Multi-Modal Parsers + LLM', 'PostgreSQL Storage'],
    mockStats: [
      { label: 'Supported Formats', value: '6 Types' },
      { label: 'Avg Latency', value: '1.4s' },
      { label: 'Sentiment Accuracy', value: '94.2%' }
    ]
  },
  {
    id: 'milestofund',
    num: '02',
    title: 'MilestoFund',
    subtitle: 'Milestone-Based Crowdfunding & AI Creator Suite',
    category: 'Full-Stack & FinTech',
    screenshot: '', // Set to '/projects/milestofund.png' once screenshot is added
    accent: 'from-emerald-500/20 via-teal-500/10 to-zinc-900',
    tags: ['React', 'Node.js', 'Express', 'Supabase', 'Razorpay', 'Gemini AI'],
    liveUrl: 'https://milesto-fund-frontend.vercel.app/',
    githubUrl: 'https://github.com/Nikita-Parjane27/MilestoFund-CrowFund',
    description:
      'A full-stack crowdfunding platform tailored for Indian creators featuring milestone-based fund releases, Razorpay payment integration, JWT authentication, and five integrated Gemini AI creator tools.',
    highlights: [
      'Integrated 5 Gemini AI tools: Campaign Writer, Title Generator, Reward Proposer, Pitch Improver & Risk Analyzer',
      'Secure Razorpay webhook verification and milestone-gated escrow release logic',
      'Role-based JWT authentication and real-time campaign analytics with Supabase'
    ],
    architecture: ['React Frontend', 'Node.js + Express REST API', 'Razorpay + Gemini AI', 'Supabase PostgreSQL'],
    mockStats: [
      { label: 'AI Creator Tools', value: '5 Modules' },
      { label: 'Payment Gateway', value: 'Razorpay' },
      { label: 'Release Model', value: 'Milestone' }
    ]
  },
  {
    id: 'gemini-journal',
    num: '03',
    title: 'Personal Gemini Journal',
    subtitle: 'Cloud-Native AI Journal with Semantic RAG Search',
    category: 'Cloud & AI',
    screenshot: '', // Set to '/projects/gemini-journal.png' once screenshot is added
    accent: 'from-cyan-500/20 via-sky-500/10 to-zinc-900',
    tags: ['Python', 'Streamlit', 'Google Cloud Run', 'Firestore', 'Gemini API'],
    liveUrl: 'https://github.com/Nikita-Parjane27', // Update with Cloud Run / repo URL
    githubUrl: 'https://github.com/Nikita-Parjane27', // Update with specific repo URL
    description:
      'Containerized AI journaling application deployed on Google Cloud Run with Firebase Authentication, per-user Cloud Firestore isolation, and semantic Retrieval-Augmented Generation (RAG) memory search.',
    highlights: [
      'Serverless container deployment on Google Cloud Run with automatic scaling',
      'Strict per-user data isolation using Firebase Auth and Firestore security rules',
      'Semantic RAG search powered by Gemini API to surface past reflections and insights'
    ],
    architecture: ['Streamlit UI', 'Docker on Cloud Run', 'Firebase Auth + Firestore', 'Gemini RAG Engine'],
    mockStats: [
      { label: 'Runtime', value: 'Cloud Run' },
      { label: 'Retrieval', value: 'Semantic RAG' },
      { label: 'Database', value: 'Firestore' }
    ]
  },
  {
    id: 'pras',
    num: '04',
    title: 'PRAS (MeritScope)',
    subtitle: 'Progressive Result Analysis & NBA Criterion 4 System',
    category: 'Enterprise Web',
    screenshot: '', // Set to '/projects/pras.png' once screenshot is added
    accent: 'from-blue-500/20 via-indigo-500/10 to-zinc-900',
    tags: ['React', 'Vite', 'Node.js', 'ExcelJS', 'Analytics'],
    liveUrl: 'https://github.com/Nikita-Parjane27', // Update with PRAS live URL
    githubUrl: 'https://github.com/Nikita-Parjane27', // Update with PRAS repo URL
    description:
      'Full-stack academic analytics platform that parses semester-wise university Excel result sheets by Hall Ticket Number and automates NBA Criterion 4 accreditation reporting for engineering departments.',
    highlights: [
      'Automated multi-semester Excel sheet ingestion and student progression tracking',
      'One-click generation of NBA Criterion 4 success index and backlog metrics',
      'Interactive cohort comparison charts for department faculty'
    ],
    architecture: ['React + Vite Dashboard', 'Node.js Parser Engine', 'Hall-Ticket Normalizer', 'NBA Report Generator'],
    mockStats: [
      { label: 'Report Speedup', value: '95% Faster' },
      { label: 'Compliance', value: 'NBA Crit. 4' },
      { label: 'Batch Parsing', value: '500+ Rows' }
    ]
  },
  {
    id: 'github-analyzer',
    num: '05',
    title: 'GitHub Repo Analyzer',
    subtitle: 'Automated Codebase & Stack Intelligence Tool',
    category: 'AI & Developer Tools',
    screenshot: '', // Set to '/projects/github-analyzer.png' once screenshot is added
    accent: 'from-purple-500/20 via-pink-500/10 to-zinc-900',
    tags: ['Python', 'FastAPI', 'React', 'Gemini AI', 'GitHub API'],
    liveUrl: 'https://git-repo-analyzer.netlify.app/',
    githubUrl: 'https://github.com/Nikita-Parjane27/Github-Analyzer',
    description:
      'An AI-powered developer tool that inspects any public GitHub repository—automatically detecting tech stacks, mapping directory architecture, and generating actionable code quality recommendations.',
    highlights: [
      'Asynchronous FastAPI backend traversing repository trees and dependency manifests',
      'Structured architectural breakdown and security/refactoring suggestions via Gemini AI',
      'Clean visual dependency summary for rapid developer onboarding'
    ],
    architecture: ['React UI', 'FastAPI Async Backend', 'GitHub REST Tree API', 'Gemini Analysis Engine'],
    mockStats: [
      { label: 'Backend', value: 'FastAPI' },
      { label: 'Tree Inspection', value: 'Async' },
      { label: 'Output', value: 'JSON + UI' }
    ]
  },
  {
    id: 'bullet-ai',
    num: '06',
    title: 'BulletAI',
    subtitle: 'ATS-Optimized Resume Bullet Rewriter',
    category: 'AI & Developer Tools',
    screenshot: '', // Set to '/projects/bulletai.png' once screenshot is added
    accent: 'from-amber-500/20 via-orange-500/10 to-zinc-900',
    tags: ['React', 'Vite', 'Tailwind CSS', 'OpenAI API'],
    liveUrl: 'https://bullet-ai-rewritter.vercel.app/',
    githubUrl: 'https://github.com/Nikita-Parjane27/BulletAI--Rewritter',
    description:
      'Open-source resume engineering tool that transforms raw project or internship notes into quantified, action-verb-driven, ATS-optimized resume bullet points.',
    highlights: [
      'Prompt-engineered impact framing enforcing XYZ metric-driven resume standards',
      'Instant side-by-side comparison and one-click clipboard workflow',
      'Zero-clutter minimalist interface designed for rapid job application tailoring'
    ],
    architecture: ['React + Vite Client', 'Prompt Engine', 'OpenAI Completion API', 'Clipboard Export'],
    mockStats: [
      { label: 'Format', value: 'ATS XYZ' },
      { label: 'Response', value: 'Instant' },
      { label: 'License', value: 'Open Source' }
    ]
  }
];

const SKILLS = [
  {
    category: 'Frontend Engineering',
    icon: Layers,
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Three.js', 'HTML5 / CSS3']
  },
  {
    category: 'Backend & APIs',
    icon: Server,
    items: ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'Flask', 'Java', 'REST & GraphQL']
  },
  {
    category: 'Cloud, Data & AI',
    icon: Database,
    items: ['Oracle Cloud (OCI)', 'AWS', 'Google Cloud Run', 'PostgreSQL', 'Supabase', 'Firebase', 'Gemini & OpenAI APIs']
  }
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [modalTab, setModalTab] = useState('preview');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle');
  const [githubStats, setGithubStats] = useState({
    repos: {},
    totalRepos: null,
    totalStars: 0,
    topLanguages: []
  });

  useEffect(() => {
    fetch('https://api.github.com/users/Nikita-Parjane27/repos?per_page=100')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!Array.isArray(data)) return;
        const repoMap = {};
        const langCounts = {};
        let starsSum = 0;

        data.forEach((repo) => {
          starsSum += repo.stargazers_count || 0;
          if (repo.language) {
            langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
          }
          repoMap[repo.name.toLowerCase()] = {
            stars: repo.stargazers_count,
            language: repo.language,
            updatedAt: new Date(repo.updated_at).toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric'
            })
          };
        });

        const sortedLangs = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([lang]) => lang);

        setGithubStats({
          repos: repoMap,
          totalRepos: data.length,
          totalStars: starsSum,
          topLanguages: sortedLangs
        });
      })
      .catch(() => { });
  }, []);

  const categories = [
    'All',
    'AI & Full-Stack',
    'Full-Stack & FinTech',
    'Cloud & AI',
    'Enterprise Web',
    'AI & Developer Tools'
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormStatus('sending');

    if (WEB3FORMS_ACCESS_KEY) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `Portfolio Inquiry from ${formData.name}`,
            ...formData
          })
        });
        const data = await res.json();
        if (data.success) {
          setFormStatus('sent');
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setFormStatus('idle'), 5000);
          return;
        }
      } catch {
        // Fall through to mailto fallback
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:nikitaparjane27@gmail.com?subject=${subject}&body=${body}`, '_blank');
    setFormStatus('fallback');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus('idle'), 4000);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] bg-arch-grid">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-display font-bold tracking-tight text-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" />
            <span>NIKITA.PARJANE</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#skills" className="hover:text-white transition-colors">Stack</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="/Nikita_Parjane_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 text-xs font-mono text-zinc-200 hover:border-orange-500/50 hover:text-orange-400 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-orange-500" />
              <span>Resume</span>
            </a>
            <a
              href="https://github.com/Nikita-Parjane27"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/nikita-parjane/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH 3D CANVAS */}
      <section className="relative border-b border-zinc-800/80 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/80 text-xs font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for 2027 Full-Stack &amp; Software Engineering Roles</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08]">
              Nikita Parjane
              <span className="block text-zinc-400 text-2xl sm:text-4xl font-medium mt-2">
                Full-Stack Developer &amp; AI Systems Builder
              </span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
              I architect scalable web applications, high-throughput REST APIs, and applied Generative AI products—combining clean frontend engineering with resilient cloud backends.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-orange-500 hover:bg-orange-400 text-zinc-950 font-semibold text-sm transition-colors"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="/Nikita_Parjane_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-800 hover:border-zinc-600 bg-zinc-900/60 text-zinc-200 font-medium text-sm transition-colors"
              >
                <FileText className="w-4 h-4 text-orange-400" />
                <span>View Resume</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-800 hover:border-zinc-600 bg-zinc-900/30 text-zinc-300 font-medium text-sm transition-colors"
              >
                <span>Get In Touch</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80 max-w-lg">
              <div>
                <div className="font-display text-xl font-bold text-white">Next.js / React</div>
                <div className="text-xs text-zinc-500 font-mono mt-0.5">Frontend Architecture</div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-white">
                  {githubStats.totalRepos ? `${githubStats.totalRepos}+ Repos` : 'Node / FastAPI'}
                </div>
                <div className="text-xs text-zinc-500 font-mono mt-0.5">
                  {githubStats.totalRepos ? 'Live GitHub Activity' : 'Backend & APIs'}
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-emerald-400">OCI 96%</div>
                <div className="text-xs text-zinc-500 font-mono mt-0.5">Cloud Certified</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 backdrop-blur-sm p-2 relative">
              <div className="absolute top-3 left-4 z-10 flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                <Box className="w-3.5 h-3.5 text-orange-500" />
                <span>INTERACTIVE 3D MESH · DRAG TO ROTATE</span>
              </div>
              <Hero3DCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT & CREDENTIALS */}
      <section id="about" className="border-b border-zinc-800/80 py-20">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-4 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-orange-500">01 / Profile</div>
            <h2 className="text-3xl font-bold tracking-tight">Engineering with precision and purpose.</h2>

            <div className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 p-5 transition-all duration-500 hover:shadow-[0_0_40px_-15px_rgba(249,115,22,0.28)]">
              <div className="flex items-center gap-5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-[999px] bg-gradient-to-b from-orange-500/40 via-zinc-700/20 to-emerald-500/30 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500" />
                  <div className="relative w-28 h-40 sm:w-32 sm:h-44 rounded-[999px] overflow-hidden border-2 border-zinc-700/90 group-hover:border-orange-500/70 bg-zinc-800 shadow-xl transition-all duration-500">
                    <img
                      src="/img/photo.jpg"
                      alt="Nikita Ashok Parjane"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 min-w-0">
                  <div className="font-display font-bold text-lg text-white leading-snug group-hover:text-orange-50 transition-colors">
                    Nikita Ashok Parjane
                  </div>
                  <div className="text-xs text-zinc-300 leading-relaxed">
                    B.Tech Computer Science &amp; Design (2027)
                  </div>
                  <div className="text-[11px] text-zinc-500 font-mono leading-relaxed pt-1">
                    MIT Chhatrapati Sambhajinagar
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-8 space-y-6 text-zinc-300 leading-relaxed">
            <Reveal delay={100} className="space-y-6">
              <p>
                I am a Full-Stack Developer and Software Engineer focused on building production-grade web applications and AI-integrated systems. From designing modular Next.js frontends and NestJS REST APIs during my software engineering internship to deploying containerized Python and Gemini AI pipelines on the cloud, I enjoy owning features end-to-end.
              </p>
              <p className="text-zinc-400">
                My engineering philosophy prioritizes clean system boundaries, predictable API contracts, and responsive user interfaces that solve tangible operational problems—whether automating university NBA accreditation analytics or enabling milestone-backed creator crowdfunding.
              </p>
            </Reveal>

            <div id="experience" className="grid sm:grid-cols-2 gap-4 pt-4">
              <Reveal delay={180}>
                <div className="h-full p-5 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-colors space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-orange-400">EXPERIENCE</span>
                    <span className="text-xs font-mono text-zinc-500">2026</span>
                  </div>
                  <div className="font-semibold text-white">Full Stack Development Intern</div>
                  <div className="text-sm text-zinc-400">LayersIQ Pvt. Ltd.</div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Engineered frontend interfaces using Next.js and built scalable backend REST APIs with NestJS in an agile sprint workflow.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <div className="h-full p-5 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-colors space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-emerald-400">CERTIFICATION</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="font-semibold text-white">OCI Architect Associate</div>
                  <div className="text-sm text-zinc-400">Oracle Cloud Infrastructure (96% Score)</div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Validated expertise in cloud compute, VCN networking, IAM security, storage architecture, and scalable cloud deployments.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL STACK */}
      <section id="skills" className="border-b border-zinc-800/80 py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <Reveal>
            <div className="text-xs font-mono uppercase tracking-widest text-orange-500">02 / Capabilities</div>
            <h2 className="text-3xl font-bold tracking-tight mt-2">Technical Stack</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {SKILLS.map((group, idx) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.category} delay={idx * 100}>
                  <div className="h-full p-6 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-colors space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-zinc-800/80 text-orange-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold text-lg text-white">{group.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 text-xs font-mono rounded-md bg-zinc-950 border border-zinc-800 text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="border-b border-zinc-800/80 py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-500">
                <span>03 / Selected Work</span>
                {githubStats.totalRepos && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px]">
                    <GitBranch className="w-3 h-3" />
                    <span>LIVE GITHUB SYNC</span>
                  </span>
                )}
              </div>
              <h2 className="text-3xl font-bold tracking-tight mt-2">Featured Projects</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${selectedCategory === cat
                      ? 'bg-orange-500 text-zinc-950 font-semibold'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* COMPACT LIVE GITHUB TELEMETRY BAR */}
          {githubStats.totalRepos && (
            <Reveal>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <FolderGit2 className="w-4 h-4 text-orange-500" />
                    <span>
                      <strong className="text-white">{githubStats.totalRepos}</strong> Public Repos
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-300">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span>
                      <strong className="text-white">{githubStats.totalStars}</strong> Total Stars
                    </span>
                  </div>
                  {githubStats.topLanguages.length > 0 && (
                    <div className="hidden sm:flex items-center gap-2 text-zinc-400">
                      <span className="text-zinc-500">Top Stack:</span>
                      <span className="text-zinc-200">{githubStats.topLanguages.join(' · ')}</span>
                    </div>
                  )}
                </div>

                <a
                  href="https://github.com/Nikita-Parjane27"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 transition-colors"
                >
                  <span>@Nikita-Parjane27</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => {
              const repoSlug = project.githubUrl.split('/').pop()?.toLowerCase();
              const liveRepo = githubStats.repos[repoSlug];

              return (
                <Reveal key={project.id} delay={(idx % 2) * 120}>
                  <article className="h-full group rounded-2xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                    <div>
                      <div
                        onClick={() => {
                          setActiveProject(project);
                          setModalTab('preview');
                        }}
                        className={`relative h-52 bg-gradient-to-br ${project.accent} border-b border-zinc-800 p-4 cursor-pointer overflow-hidden`}
                      >
                        {project.screenshot ? (
                          <img
                            src={project.screenshot}
                            alt={`${project.title} preview`}
                            className="w-full h-full object-cover rounded-lg border border-zinc-700/80 shadow-2xl group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full rounded-lg border border-zinc-700/80 bg-[#09090B]/90 shadow-2xl p-3.5 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-300">
                            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                                <span className="ml-2 text-[10px] font-mono text-zinc-500 truncate max-w-[180px]">
                                  {project.liveUrl.replace('https://', '')}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-orange-400">
                                {project.num}
                              </span>
                            </div>

                            <div className="grid grid-cols-3 gap-2 my-auto py-2">
                              {project.mockStats.map((stat) => (
                                <div
                                  key={stat.label}
                                  className="p-2 rounded bg-zinc-900/90 border border-zinc-800/90"
                                >
                                  <div className="text-[10px] text-zinc-500 font-mono truncate">{stat.label}</div>
                                  <div className="text-xs sm:text-sm font-semibold text-zinc-100 mt-0.5">
                                    {stat.value}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                              <span className="flex items-center gap-1.5">
                                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                                {project.architecture[0]} → {project.architecture[1]}
                              </span>
                              <span className="text-orange-400 group-hover:underline">Inspect Case Study →</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-xs font-mono text-zinc-500">{project.category}</div>
                            <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
                            <p className="text-xs text-orange-400 font-medium mt-0.5">{project.subtitle}</p>
                          </div>
                          <button
                            onClick={() => {
                              setActiveProject(project);
                              setModalTab('preview');
                            }}
                            className="px-2.5 py-1 rounded-md border border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-300 hover:border-orange-500/50 hover:text-orange-400 transition-colors"
                          >
                            Architecture
                          </button>
                        </div>

                        <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-[11px] font-mono rounded bg-zinc-950 border border-zinc-800 text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-zinc-800/80 bg-zinc-950/40 flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-orange-400 transition-colors"
                      >
                        <span>Live Deployment</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <div className="flex items-center gap-3">
                        {liveRepo && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500">
                            <Star className="w-3 h-3 text-amber-400" />
                            <span>{liveRepo.stars}</span>
                            <span>· {liveRepo.updatedAt}</span>
                          </span>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-orange-500">04 / Contact</div>
            <h2 className="text-3xl font-bold tracking-tight">Let’s build something reliable.</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Open to full-stack engineering roles, software development internships, and collaborative AI product builds. Reach out directly via email or social channels.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href="mailto:nikitaparjane27@gmail.com"
                className="flex items-center justify-between p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-orange-500" />
                  <div>
                    <div className="text-xs text-zinc-500 font-mono">EMAIL</div>
                    <div className="text-sm text-zinc-200">nikitaparjane27@gmail.com</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500" />
              </a>

              <a
                href="https://github.com/Nikita-Parjane27"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-orange-500" />
                  <div>
                    <div className="text-xs text-zinc-500 font-mono">GITHUB</div>
                    <div className="text-sm text-zinc-200">github.com/Nikita-Parjane27</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500" />
              </a>

              <a
                href="https://www.linkedin.com/in/nikita-parjane/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-orange-500" />
                  <div>
                    <div className="text-xs text-zinc-500 font-mono">LINKEDIN</div>
                    <div className="text-sm text-zinc-200">linkedin.com/in/nikita-parjane</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <form
              onSubmit={handleFormSubmit}
              className="p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Recruiter / Collaborator"
                    className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-400">MESSAGE</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the role, project, or engineering problem..."
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-zinc-950 font-semibold text-sm transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {formStatus === 'sending'
                      ? 'Sending...'
                      : formStatus === 'sent'
                        ? 'Message Sent!'
                        : formStatus === 'fallback'
                          ? 'Opening Mail Client...'
                          : 'Send Message'}
                  </span>
                </button>
                {formStatus === 'sent' && (
                  <span className="text-xs font-mono text-emerald-400">
                    Delivered directly to Nikita’s inbox.
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800/80 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <div>NIKITA PARJANE — FULL-STACK ENGINEER</div>
          <div>© 2026 · Built with React, Three.js &amp; Tailwind CSS</div>
        </div>
      </footer>

      {/* PROJECT CASE STUDY MODAL */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-w-2xl w-full rounded-2xl border border-zinc-800 bg-[#09090B] p-6 sm:p-8 space-y-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-orange-500">{activeProject.category}</div>
                <h3 className="text-2xl font-bold text-white mt-1">{activeProject.title}</h3>
                <p className="text-sm text-zinc-400">{activeProject.subtitle}</p>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2 border-b border-zinc-800 pb-3">
              <button
                onClick={() => setModalTab('preview')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono ${modalTab === 'preview' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
              >
                Key Highlights
              </button>
              <button
                onClick={() => setModalTab('architecture')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono ${modalTab === 'architecture' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
              >
                System Architecture
              </button>
            </div>

            {modalTab === 'preview' ? (
              <div className="space-y-4">
                <p className="text-sm text-zinc-300 leading-relaxed">{activeProject.description}</p>
                <div className="space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-zinc-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-xs font-mono text-zinc-400">REQUEST &amp; DATA PIPELINE</div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {activeProject.architecture.map((node, idx) => (
                    <div
                      key={node}
                      className="p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/50 flex items-center gap-3"
                    >
                      <span className="w-6 h-6 rounded-md bg-orange-500/15 text-orange-400 font-mono text-xs flex items-center justify-center">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium text-zinc-200">{node}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-800">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 text-xs font-mono rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg border border-zinc-700 text-xs font-mono text-zinc-200 hover:bg-zinc-800"
                >
                  GitHub Repo
                </a>
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-orange-500 text-zinc-950 text-xs font-semibold hover:bg-orange-400"
                >
                  Launch Live App ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING AI PORTFOLIO ASSISTANT */}
      <PortfolioAssistant />
    </div>
  );
}