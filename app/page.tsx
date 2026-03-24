"use client";
import { useState } from "react";

const PILLARS = [
  { id: "ai", label: "AI & Tools", color: "bg-purple-500", textColor: "text-purple-400", border: "border-purple-500" },
  { id: "flow", label: "Flow & Mindset", color: "bg-emerald-500", textColor: "text-emerald-400", border: "border-emerald-500" },
  { id: "speed", label: "Speed & Shipping", color: "bg-amber-500", textColor: "text-amber-400", border: "border-amber-500" },
  { id: "devxp", label: "Dev Experience", color: "bg-blue-500", textColor: "text-blue-400", border: "border-blue-500" },
];

const MODULES = [
  {
    id: 1, week: "Week 1", title: "AI-First Dev Setup", level: "Beginner", pillar: "ai",
    project: "Build your AI-powered dev launchpad — a configured repo with Cursor, Claude, and a working prompt library",
    outcomes: ["Configure Cursor + Claude as coding copilots", "Write effective system prompts", "Build your first AI-assisted React component"],
    tools: ["Cursor", "Claude", "Windsurf", "GitHub Copilot"],
    lessons: [
      { day: "Day 1", title: "The AI-First Mindset", desc: "Demo: build a React component with zero manual typing. Shift student expectations." },
      { day: "Day 2", title: "Tool Setup Deep-Dive", desc: "Install and configure Cursor, Claude API, GitHub Copilot side-by-side." },
      { day: "Day 3", title: "Cursor vs Windsurf", desc: "Students use both for the same task — build personal preference through experience." },
      { day: "Day 4", title: "Prompt Engineering Lab", desc: "Write .cursorrules / system prompts that follow every module." },
      { day: "Day 5", title: "Launchpad Project", desc: "Commit a shareable AI-first dev setup repo — the backbone for all future modules." },
    ],
  },
  {
    id: 2, week: "Week 2", title: "Flow State Engineering", level: "Beginner", pillar: "flow",
    project: "Design your personal deep-work system — time-blocks, environment setup, and a distraction audit",
    outcomes: ["Identify your peak coding hours", "Build a zero-distraction dev environment", "Ship code in 90-minute focus sprints"],
    tools: ["Notion", "Raycast", "Arc Browser", "Focus@Will"],
    lessons: [
      { day: "Day 1", title: "What is Flow State?", desc: "The neuroscience of deep work and why most developers never reach it." },
      { day: "Day 2", title: "Environment Architecture", desc: "Hardware, lighting, noise, and software configurations that trigger focus." },
      { day: "Day 3", title: "Time-Block Systems", desc: "Design a weekly schedule optimized for creative coding sessions." },
      { day: "Day 4", title: "Distraction Audit", desc: "Map every interruption source and eliminate or batch them." },
      { day: "Day 5", title: "Personal Flow Playbook", desc: "Document your ideal dev day — a ritual you can run every morning." },
    ],
  },
  {
    id: 3, week: "Weeks 3–4", title: "Ship Something Real", level: "Intermediate", pillar: "speed",
    project: "Take an idea from zero to deployed in 48 hours — a landing page, mini-tool, or portfolio site",
    outcomes: ["Use v0/Bolt for rapid scaffolding", "Deploy to Vercel in under 5 minutes", "Iterate with AI feedback loops"],
    tools: ["v0 by Vercel", "Bolt.new", "Vercel", "Tailwind CSS"],
    lessons: [
      { day: "Day 1", title: "MVP Discipline", desc: "The one-feature rule: define the smallest shippable unit before writing code." },
      { day: "Day 2", title: "Rapid Scaffolding with v0", desc: "Prompt-to-UI: generate full page layouts from plain English descriptions." },
      { day: "Day 3", title: "Bolt.new Deep-Dive", desc: "Full-stack apps in the browser — no local setup required." },
      { day: "Day 4", title: "Deploy in 5 Minutes", desc: "GitHub → Vercel pipeline: push, deploy, share." },
      { day: "Day 5–8", title: "48-Hour Sprint", desc: "Build and deploy a real project — live URL required for completion." },
    ],
  },
  {
    id: 4, week: "Weeks 5–6", title: "Full-Stack AI Patterns", level: "Intermediate", pillar: "devxp",
    project: "Build a full-stack app with AI-assisted backend — API routes, database queries written by Claude",
    outcomes: ["Generate API routes with AI", "Use Claude for SQL/ORM queries", "Implement auth with AI guidance"],
    tools: ["Next.js", "Supabase", "Prisma", "Claude API"],
    lessons: [
      { day: "Day 1", title: "AI Code Review Culture", desc: "How to prompt Claude for architectural feedback, not just bug fixes." },
      { day: "Day 2", title: "Database Design with AI", desc: "Describe your data in English — let Claude generate the schema." },
      { day: "Day 3", title: "API Routes", desc: "Build CRUD endpoints with AI pair programming." },
      { day: "Day 4", title: "Auth in a Day", desc: "Implement login/register with Next-Auth or Supabase Auth, guided by Claude." },
      { day: "Day 5–8", title: "Full-Stack Sprint", desc: "Build a complete app with auth, data, and deployed API." },
    ],
  },
  {
    id: 5, week: "Weeks 7–8", title: "AI in Production", level: "Advanced", pillar: "ai",
    project: "Add an AI feature to a real app — a chat assistant, content generator, or smart search",
    outcomes: ["Integrate OpenAI / Claude API into a product", "Handle streaming responses", "Manage costs and rate limits"],
    tools: ["OpenAI API", "Claude API", "Vercel AI SDK", "LangChain"],
    lessons: [
      { day: "Day 1", title: "Choosing Your AI Stack", desc: "OpenAI vs Anthropic vs open-source — tradeoffs for production." },
      { day: "Day 2", title: "Streaming UX", desc: "Implement real-time token streaming with Vercel AI SDK." },
      { day: "Day 3", title: "Prompt Safety", desc: "Injection attacks, guardrails, and content moderation in production." },
      { day: "Day 4", title: "Cost Management", desc: "Token budgeting, caching strategies, and model selection logic." },
      { day: "Day 5–8", title: "AI Feature Sprint", desc: "Ship a real AI-powered feature to your existing or new product." },
    ],
  },
  {
    id: 6, week: "Weeks 8–9", title: "Advanced Flow Systems", level: "Advanced", pillar: "flow",
    project: "Build a personal OS — custom keyboard shortcuts, automation scripts, and AI-assisted workflows",
    outcomes: ["Automate repetitive dev tasks", "Build custom Raycast extensions", "Create AI pipelines for daily workflows"],
    tools: ["Raycast", "Zapier", "n8n", "AppleScript / Shell"],
    lessons: [
      { day: "Day 1", title: "Keyboard-Driven Development", desc: "Eliminate mouse use for common actions — speed through muscle memory." },
      { day: "Day 2", title: "Automation Inventory", desc: "Map every repeated action in your dev day and prioritize what to automate." },
      { day: "Day 3", title: "Raycast Extensions", desc: "Build custom extensions that talk to your APIs and tools." },
      { day: "Day 4", title: "AI Pipelines", desc: "Chain prompts: idea → outline → code → PR description, all automated." },
      { day: "Day 5–8", title: "Personal OS Build", desc: "Document and publish your complete automation stack." },
    ],
  },
  {
    id: 7, week: "Weeks 10–11", title: "Shipping at Scale", level: "Advanced", pillar: "speed",
    project: "Set up a CI/CD pipeline, feature flags, and monitoring for a production-ready app",
    outcomes: ["Configure GitHub Actions for auto-deploy", "Implement feature flags with PostHog", "Add error tracking and uptime monitoring"],
    tools: ["GitHub Actions", "PostHog", "Sentry", "Vercel Analytics"],
    lessons: [
      { day: "Day 1", title: "The Shipping Mindset", desc: "Done > perfect: how top teams ship 10x/day without breaking things." },
      { day: "Day 2", title: "CI/CD with GitHub Actions", desc: "Build lint → test → deploy pipelines that run on every push." },
      { day: "Day 3", title: "Feature Flags", desc: "Ship features to 1% of users before rolling out to everyone." },
      { day: "Day 4", title: "Monitoring & Alerts", desc: "Sentry for errors, Vercel Analytics for performance, PostHog for behaviour." },
      { day: "Day 5–8", title: "Production Pipeline Sprint", desc: "Get your project to production-grade deployment standards." },
    ],
  },
  {
    id: 8, week: "Week 12", title: "Capstone: AI-Powered Product", level: "Advanced", pillar: "devxp",
    project: "Build and launch a complete AI-powered product from scratch — with real users, deployed, and presented on Demo Day",
    outcomes: ["Define an idea, ship an MVP, acquire first users", "Present a live demo to peers and mentors", "Document your AI-first process end-to-end"],
    tools: ["All tools from previous modules", "Product Hunt", "Twitter/X", "Loom"],
    lessons: [
      { day: "Days 1–2", title: "Idea Validation", desc: "Talk to 5 potential users before writing a single line of code." },
      { day: "Days 3–5", title: "AI-Assisted Build Sprint", desc: "Build fast using every technique from the previous 11 weeks." },
      { day: "Days 6–7", title: "Launch Prep", desc: "Landing page, onboarding flow, and first-user acquisition plan." },
      { day: "Day 8", title: "Demo Day", desc: "Live demos, peer feedback, and celebration of what you've shipped." },
    ],
  },
];

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "bg-emerald-500/20 text-emerald-300",
  Intermediate: "bg-amber-500/20 text-amber-300",
  Advanced: "bg-red-500/20 text-red-300",
};

const PILLAR_MAP: Record<string, typeof PILLARS[0]> = Object.fromEntries(
  PILLARS.map((p) => [p.id, p])
);

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = MODULES.filter((m) => {
    if (activeFilter === "all") return true;
    if (["Beginner", "Intermediate", "Advanced"].includes(activeFilter)) return m.level === activeFilter;
    return m.pillar === activeFilter;
  });

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0f]/80 backdrop-blur border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <span className="font-bold tracking-widest text-sm text-white/60 uppercase">VIBE.DEV</span>
        <div className="flex items-center gap-6 text-sm text-white/50">
          <span>Curriculum</span>
          <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold">12 Weeks</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-20 pb-16 max-w-5xl mx-auto">
        <p className="text-purple-400 text-xs font-mono tracking-widest uppercase mb-4">— course curriculum</p>
        <h1 className="text-6xl font-black leading-none mb-4">
          Vibe Coding:<br />
          <span className="text-white/20">Boosted</span> Software<br />
          Developer
        </h1>
        <p className="text-white/40 text-lg mt-6 mb-10">
          A project-based path for all levels — ship faster, think in AI, stay in flow.
        </p>
        <div className="flex gap-12">
          {[["8", "MODULES"], ["12", "WEEKS"], ["8", "PROJECTS"], ["∞", "VIBES"]].map(([n, l]) => (
            <div key={l}>
              <div className="text-4xl font-black">{n}</div>
              <div className="text-white/30 text-xs tracking-widest uppercase">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="px-6 max-w-5xl mx-auto mb-10 flex flex-wrap gap-3">
        {PILLARS.map((p) => (
          <span key={p.id} className={`flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full bg-white/5 border border-white/10 ${p.textColor}`}>
            <span className={`w-2 h-2 rounded-full ${p.color}`} /> {p.label}
          </span>
        ))}
      </section>

      {/* Filters */}
      <section className="px-6 max-w-5xl mx-auto mb-12">
        <p className="text-white/30 text-xs tracking-widest uppercase mb-3">FILTER</p>
        <div className="flex flex-wrap gap-2">
          {["all", "Beginner", "Intermediate", "Advanced", ...PILLARS.map((p) => p.id)].map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeFilter === f
                  ? "bg-white text-black"
                  : "bg-white/5 text-white/50 hover:bg-white/10"
              }`}
            >
              {f === "all" ? "All" : f === "ai" ? "AI & Tools" : f === "flow" ? "Flow" : f === "speed" ? "Speed" : f === "devxp" ? "Dev XP" : f}
            </button>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="px-6 max-w-5xl mx-auto pb-24 space-y-4">
        {filtered.map((mod) => {
          const pillar = PILLAR_MAP[mod.pillar];
          const isOpen = expanded === mod.id;
          return (
            <div
              key={mod.id}
              className={`rounded-2xl border border-white/10 overflow-hidden transition-all ${isOpen ? "bg-white/5" : "bg-white/[0.02] hover:bg-white/[0.04]"}`}
            >
              <button
                className="w-full text-left px-6 py-5 flex items-center gap-4"
                onClick={() => setExpanded(isOpen ? null : mod.id)}
              >
                <div className={`w-1 self-stretch rounded-full ${pillar.color}`} />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-white/30 text-xs font-mono">{String(mod.id).padStart(2, "0")}</span>
                    <span className="text-white/30 text-xs">{mod.week}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${LEVEL_COLORS[mod.level]}`}>{mod.level}</span>
                    <span className={`text-xs ${pillar.textColor}`}>{pillar.label}</span>
                  </div>
                  <h3 className="text-lg font-bold">{mod.title}</h3>
                </div>
                <span className="text-white/30 text-xl">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 ml-5 space-y-6">
                  {/* Project */}
                  <div className={`rounded-xl border ${pillar.border} border-opacity-30 bg-white/5 p-4`}>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-1 font-mono">Project</p>
                    <p className="text-white/80">{mod.project}</p>
                  </div>

                  {/* Lessons */}
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-3 font-mono">Daily Breakdown</p>
                    <div className="space-y-2">
                      {mod.lessons.map((l) => (
                        <div key={l.day} className="flex gap-4 p-3 rounded-lg bg-white/[0.03]">
                          <span className="text-xs font-mono text-white/30 w-16 shrink-0 pt-0.5">{l.day}</span>
                          <div>
                            <p className="text-sm font-semibold text-white/80">{l.title}</p>
                            <p className="text-xs text-white/40 mt-0.5">{l.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outcomes & Tools */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-widest mb-2 font-mono">Outcomes</p>
                      <ul className="space-y-1">
                        {mod.outcomes.map((o) => (
                          <li key={o} className="text-xs text-white/60 flex gap-2"><span className="text-emerald-400">✓</span>{o}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-widest mb-2 font-mono">Tools</p>
                      <div className="flex flex-wrap gap-1.5">
                        {mod.tools.map((t) => (
                          <span key={t} className="text-xs bg-white/10 text-white/60 px-2 py-0.5 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-white/20 text-xs">
        Vibe Coding: Boosted Software Developer · 12 Weeks · 8 Modules · Built with AI
      </footer>
    </main>
  );
}
