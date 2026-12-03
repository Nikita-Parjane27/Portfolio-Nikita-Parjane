import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, X, User } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
  "What did Nikita build at LayersIQ?",
  "Tell me about her OCI certification",
  "Which projects use Python & FastAPI?",
  "How can I hire or contact Nikita?"
];

function getPortfolioReply(input) {
  const q = input.toLowerCase();

  if (q.includes('layersiq') || q.includes('intern') || q.includes('experience') || q.includes('work')) {
    return "During her Full Stack Development Internship at LayersIQ Pvt. Ltd. (2026), Nikita engineered modular frontend applications using Next.js and built scalable backend REST APIs with NestJS inside an agile sprint workflow.";
  }
  if (q.includes('cloud') || q.includes('oci') || q.includes('oracle') || q.includes('cert')) {
    return "Nikita earned the Oracle Cloud Infrastructure (OCI) Architect Associate certification with a 96% score, alongside hands-on deployments on Google Cloud Run, AWS, Supabase, and Firebase Firestore.";
  }
  if (q.includes('python') || q.includes('fastapi') || q.includes('flask') || q.includes('backend')) {
    return "Nikita builds async Python backends with FastAPI and Flask—most notably in GitHub Repo Analyzer (async FastAPI + Gemini AI), PRAGYAN AI (Flask multi-modal inference API), and Personal Gemini Journal (Python + Cloud Run).";
  }
  if (q.includes('ai') || q.includes('gemini') || q.includes('rag') || q.includes('llm')) {
    return "Her applied AI work includes MilestoFund (5 integrated Gemini AI creator tools), Personal Gemini Journal (semantic RAG search over Firestore), PRAGYAN AI (multi-modal summarization), and BulletAI (ATS resume optimization).";
  }
  if (q.includes('pras') || q.includes('meritscope') || q.includes('nba')) {
    return "PRAS (Progressive Result Analysis System) is an enterprise academic analytics platform Nikita built with React and Node.js to parse multi-semester university Excel result sheets by Hall Ticket Number and automate NBA Criterion 4 accreditation reporting.";
  }
  if (q.includes('milestofund') || q.includes('crowdfund') || q.includes('razorpay')) {
    return "MilestoFund is a full-stack crowdfunding platform for Indian creators featuring milestone-based fund releases, Razorpay payment integration, JWT auth, and 5 integrated Gemini AI creator tools.";
  }
  if (q.includes('stack') || q.includes('skill') || q.includes('react') || q.includes('next')) {
    return "Nikita's core stack spans React, Next.js, TypeScript, Tailwind CSS, and Three.js on the frontend; Node.js, NestJS, Express, Python, FastAPI, and Java on the backend; and PostgreSQL, Supabase, Firebase, and OCI/AWS on the cloud.";
  }
  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('resume') || q.includes('education') || q.includes('college')) {
    return "Nikita is pursuing a B.Tech in Computer Science & Design (2027 batch) at MIT Chhatrapati Sambhajinagar and is open to Full-Stack & Software Engineering roles. Email her at nikitaparjane27@gmail.com or click 'View Resume' in the top bar.";
  }
  if (q.includes('pragyan')) {
    return "PRAGYAN AI is a multi-format summarization and sentiment analysis platform Nikita built using React, Flask, Python, PostgreSQL, and Generative AI to extract real-time insights from text, PDFs, images, audio, video, and Excel files.";
  }
  if (q.includes('bullet')) {
    return "BulletAI is Nikita's open-source ATS resume bullet rewriter built with React, Vite, Tailwind CSS, and OpenAI API—turning raw experience notes into quantified, action-verb-driven resume bullets.";
  }
  if (q.includes('github') || q.includes('analyzer')) {
    return "GitHub Repo Analyzer uses an async Python FastAPI backend, React frontend, and Gemini AI to inspect public repositories, detect tech stacks, and recommend architectural improvements.";
  }
  if (q.includes('docker') || q.includes('git') || q.includes('tool') || q.includes('devops')) {
    return "Nikita uses Git, GitHub Actions, Docker, and Google Cloud Run for containerized deployments, alongside PostgreSQL, Supabase, and Firebase Firestore for data persistence.";
  }
  if (q.includes('relocat') || q.includes('location') || q.includes('remote') || q.includes('available') || q.includes('when')) {
    return "Nikita is based in Chhatrapati Sambhajinagar, Maharashtra (graduating in 2027) and is open to full-time Software Engineering roles, internships, and remote or relocation opportunities.";
  }

  return "Nikita Parjane is a Full-Stack Developer & AI Systems Builder skilled in React, Next.js, Node.js, NestJS, Python, FastAPI, and Cloud deployments (OCI 96%). Try asking about her LayersIQ internship, cloud certification, or specific projects!";
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm Nikita's portfolio assistant. Ask me any question about her internship experience, cloud certification, or full-stack & AI projects."
    }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getPortfolioReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply }
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="w-[340px] sm:w-[380px] rounded-2xl border border-zinc-800 bg-[#09090B]/95 backdrop-blur-md shadow-2xl overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-zinc-800 bg-zinc-900/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-display font-semibold text-sm text-white">Ask Nikita&apos;s AI</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              aria-label="Close Assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 h-72 overflow-y-auto space-y-3 text-xs leading-relaxed">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-md bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`px-3 py-2 rounded-xl max-w-[80%] ${
                    msg.role === 'user'
                      ? 'bg-orange-500 text-zinc-950 font-medium'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-200'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.role === 'user' && (
                  <div className="w-6 h-6 rounded-md bg-zinc-800 text-zinc-300 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="text-[10px] font-mono px-2 py-1 rounded-md border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-orange-400 hover:border-orange-500/40 transition-colors text-left"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 border-t border-zinc-800 flex items-center gap-2 bg-zinc-950"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about stack, experience, projects..."
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="p-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-zinc-950 transition-colors"
              aria-label="Send"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-zinc-900/95 hover:bg-zinc-800 border border-zinc-700 hover:border-orange-500/60 text-white shadow-xl backdrop-blur-md transition-all duration-300"
        >
          <Sparkles className="w-4 h-4 text-orange-500 group-hover:rotate-12 transition-transform" />
          <span className="text-xs font-mono font-medium">Ask Nikita&apos;s AI</span>
        </button>
      )}
    </div>
  );
}