import { useMemo, useState } from "react";
import { ArrowRight, BarChart3, Briefcase, Check, ChevronRight, Clipboard, Copy, FileText, Gauge, Globe2, Lightbulb, LineChart, Loader2, MessageSquareText, Rocket, ShieldCheck, Sparkles, Target, Wand2, Zap } from "lucide-react";

type Tone = "investor" | "product" | "enterprise";

type Pitch = {
  oneLiner: string;
  problem: string;
  solution: string;
  audience: string;
  market: string;
  businessModel: string;
  moat: string;
  roadmap: string[];
  metrics: { label: string; value: string; delta: string }[];
  slides: { title: string; body: string }[];
  risks: { risk: string; response: string }[];
};

const examples = [
  "AI assistant that helps recruiters screen candidates faster without losing human judgment",
  "Climate fintech app that helps small businesses estimate and reduce carbon costs",
  "Developer tool that turns customer bug reports into reproducible test cases",
];

const tones = [
  { id: "investor" as const, label: "Investor-ready", helper: "Funding narrative with traction and market framing" },
  { id: "product" as const, label: "Product-led", helper: "Clear user journey, features, and adoption flow" },
  { id: "enterprise" as const, label: "Enterprise", helper: "ROI, security, workflow, and buyer pain" },
];

function inferDomain(input: string) {
  const text = input.toLowerCase();
  if (text.includes("recruit") || text.includes("candidate") || text.includes("hr") || text.includes("hiring")) return "recruiting teams";
  if (text.includes("finance") || text.includes("fintech") || text.includes("invoice") || text.includes("payment")) return "finance operators";
  if (text.includes("developer") || text.includes("code") || text.includes("bug") || text.includes("api")) return "software teams";
  if (text.includes("health") || text.includes("clinic") || text.includes("doctor")) return "healthcare teams";
  if (text.includes("education") || text.includes("student") || text.includes("teacher")) return "learning organizations";
  return "modern operators";
}

function buildPitch(idea: string, audience: string, tone: Tone): Pitch {
  const cleanIdea = idea.trim() || examples[0];
  const target = audience.trim() || inferDomain(cleanIdea);

  return {
    oneLiner: `${cleanIdea} — packaged as a focused AI workflow for ${target}.`,
    problem: `${target[0]?.toUpperCase() + target.slice(1)} still rely on fragmented notes, manual research, and slow back-and-forth decisions. The result is inconsistent output quality, longer cycles, and missed opportunities when teams need to move quickly.`,
    solution: "PitchForge turns a rough startup concept into a polished investor narrative: positioning, market logic, slide structure, risk handling, and launch priorities. It behaves like a strategic copilot rather than a blank text generator.",
    audience: target,
    market: `The initial wedge is ${target} who already use AI tools but need repeatable, presentation-ready outputs. Expansion comes from templates for sales, fundraising, product launches, and internal strategy reviews.`,
    businessModel: tone === "enterprise" ? "Team subscription with workspace governance, template libraries, and export controls." : "Freemium self-serve product with paid exports, team workspaces, and premium pitch review credits.",
    moat: "Workflow-specific prompt architecture, curated pitch patterns, and a growing library of outcome-tested templates create a quality advantage over generic chatbots.",
    roadmap: [
      "MVP: interactive pitch generator with copy-ready outputs",
      "v1: MiMo API integration for deeper reasoning and language variants",
      "v2: deck export, collaborator comments, and saved workspaces",
      "v3: benchmark scoring against investor-style criteria",
    ],
    metrics: [
      { label: "Pitch draft time", value: "8 min", delta: "from 2+ hours" },
      { label: "Template coverage", value: "12", delta: "core deck sections" },
      { label: "Readiness score", value: "87%", delta: "+24 pts" },
    ],
    slides: [
      { title: "1. Problem", body: "Manual pitch creation is slow, inconsistent, and difficult for early teams without strategic advisors." },
      { title: "2. Solution", body: "An AI pitch workspace that converts rough ideas into structured, investor-ready narratives." },
      { title: "3. Market", body: `Start with ${target}; expand into founders, accelerators, product teams, and innovation units.` },
      { title: "4. Product", body: "Guided inputs, AI-generated sections, risk analysis, copy-ready slides, and export-ready summaries." },
      { title: "5. Business Model", body: tone === "enterprise" ? "Seat-based teams plus enterprise controls." : "Freemium with paid team and export tiers." },
      { title: "6. Why Now", body: "LLMs have made ideation cheap; the new bottleneck is structured judgment and polished execution." },
    ],
    risks: [
      { risk: "Generic AI outputs", response: "Use constrained frameworks, scoring rubrics, and vertical-specific templates." },
      { risk: "Trust and accuracy", response: "Separate assumptions from facts and prompt users to validate market claims." },
      { risk: "Low willingness to pay", response: "Start with urgent moments: fundraising, demo days, sales decks, and strategic planning." },
    ],
  };
}

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{children}</span>;
}

function SectionCard({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/55 p-6 shadow-2xl shadow-black/20 backdrop-blur">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-300/20">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      {children}
    </section>
  );
}

export default function App() {
  const [idea, setIdea] = useState(examples[0]);
  const [audience, setAudience] = useState("Recruiting teams at fast-growing startups");
  const [tone, setTone] = useState<Tone>("investor");
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [submittedIdea, setSubmittedIdea] = useState(idea);
  const [submittedAudience, setSubmittedAudience] = useState(audience);
  const [submittedTone, setSubmittedTone] = useState<Tone>(tone);

  const pitch = useMemo(() => buildPitch(submittedIdea, submittedAudience, submittedTone), [submittedIdea, submittedAudience, submittedTone]);

  const exportText = useMemo(() => {
    return [
      "PitchForge AI — Startup Pitch Output",
      "",
      `One-liner: ${pitch.oneLiner}`,
      "",
      `Problem: ${pitch.problem}`,
      `Solution: ${pitch.solution}`,
      `Audience: ${pitch.audience}`,
      `Market: ${pitch.market}`,
      `Business model: ${pitch.businessModel}`,
      `Moat: ${pitch.moat}`,
      "",
      "Slide Outline:",
      ...pitch.slides.map((slide) => `- ${slide.title}: ${slide.body}`),
      "",
      "Roadmap:",
      ...pitch.roadmap.map((item) => `- ${item}`),
    ].join("\n");
  }, [pitch]);

  function generate() {
    setIsGenerating(true);
    window.setTimeout(() => {
      setSubmittedIdea(idea);
      setSubmittedAudience(audience);
      setSubmittedTone(tone);
      setIsGenerating(false);
    }, 550);
  }

  async function copyOutput() {
    await navigator.clipboard.writeText(exportText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#060814] text-slate-100">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-12rem] top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-8rem] top-20 h-[30rem] w-[30rem] rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[32rem] w-[32rem] rounded-full bg-violet-500/20 blur-3xl" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-xl shadow-cyan-500/20">
            <Rocket className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold tracking-tight text-white">PitchForge AI</p>
            <p className="text-xs text-slate-400">Startup pitch builder</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a href="#builder" className="hover:text-white">Builder</a>
          <a href="#output" className="hover:text-white">Output</a>
          <a href="#roadmap" className="hover:text-white">Roadmap</a>
        </nav>
        <a href="#builder" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-100">
          Try demo
        </a>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 pb-12 pt-10 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:pt-20">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-sm text-cyan-200">
            <Sparkles className="h-4 w-4" /> Powered by Xiaomi MiMo-ready workflows
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
            Turn a rough startup idea into an investor-ready pitch.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            PitchForge AI creates clear positioning, slide structure, market framing, risk handling, and launch priorities from a few simple inputs — built for founders, accelerators, and product teams.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Pill>AI pitch narrative</Pill>
            <Pill>Slide outline</Pill>
            <Pill>Risk analysis</Pill>
            <Pill>Roadmap scoring</Pill>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#builder" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-300 px-5 py-3 font-semibold text-slate-950 shadow-xl shadow-cyan-500/20 hover:bg-cyan-200">
              Build a pitch <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#output" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white hover:bg-white/10">
              View sample output
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <div className="rounded-[1.55rem] border border-white/10 bg-slate-950/80 p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Pitch readiness</p>
                <p className="text-3xl font-semibold text-white">87%</p>
              </div>
              <div className="rounded-2xl bg-emerald-400/10 px-3 py-2 text-sm text-emerald-300 ring-1 ring-emerald-300/20">Strong</div>
            </div>
            <div className="space-y-3">
              {pitch.metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">{metric.label}</span>
                    <span className="text-xs text-cyan-200">{metric.delta}</span>
                  </div>
                  <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-cyan-300/15 to-violet-400/15 p-4 ring-1 ring-white/10">
              <div className="mb-3 flex items-center gap-2 text-cyan-200">
                <Wand2 className="h-4 w-4" /> AI-generated one-liner
              </div>
              <p className="text-sm leading-6 text-slate-200">{pitch.oneLiner}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="builder" className="relative z-10 mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[.9fr_1.1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200 ring-1 ring-violet-300/20">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Pitch Builder</h2>
              <p className="text-sm text-slate-400">Enter a concept and generate a structured pitch.</p>
            </div>
          </div>

          <label className="text-sm font-medium text-slate-200">Startup idea</label>
          <textarea value={idea} onChange={(event) => setIdea(event.target.value)} className="mt-2 min-h-32 w-full rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-sm text-white outline-none ring-cyan-300/40 placeholder:text-slate-500 focus:ring-2" />

          <label className="mt-5 block text-sm font-medium text-slate-200">Target audience</label>
          <input value={audience} onChange={(event) => setAudience(event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-sm text-white outline-none ring-cyan-300/40 placeholder:text-slate-500 focus:ring-2" />

          <div className="mt-5">
            <p className="text-sm font-medium text-slate-200">Narrative style</p>
            <div className="mt-3 grid gap-3">
              {tones.map((item) => (
                <button key={item.id} onClick={() => setTone(item.id)} className={`rounded-2xl border p-4 text-left transition ${tone === item.id ? "border-cyan-300/60 bg-cyan-300/10" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"}`}>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-white">{item.label}</p>
                      <p className="mt-1 text-sm text-slate-400">{item.helper}</p>
                    </div>
                    {tone === item.id ? <Check className="h-5 w-5 text-cyan-200" /> : <ChevronRight className="h-5 w-5 text-slate-500" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button onClick={generate} className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-semibold text-slate-950 hover:bg-cyan-100">
            {isGenerating ? <Loader2 className="h-5 w-5 animate-spin" /> : <Zap className="h-5 w-5" />}
            {isGenerating ? "Generating pitch..." : "Generate pitch"}
          </button>
        </div>

        <div id="output" className="grid gap-6">
          <SectionCard icon={Target} title="Strategic Narrative">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Problem</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">{pitch.problem}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Solution</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">{pitch.solution}</p>
              </div>
            </div>
          </SectionCard>

          <div className="grid gap-6 md:grid-cols-2">
            <SectionCard icon={Globe2} title="Market">
              <p className="text-sm leading-6 text-slate-300">{pitch.market}</p>
            </SectionCard>
            <SectionCard icon={Briefcase} title="Business Model">
              <p className="text-sm leading-6 text-slate-300">{pitch.businessModel}</p>
            </SectionCard>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <SectionCard icon={FileText} title="Investor Slide Outline">
            <div className="grid gap-3 md:grid-cols-2">
              {pitch.slides.map((slide) => (
                <div key={slide.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="font-semibold text-white">{slide.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{slide.body}</p>
                </div>
              ))}
            </div>
            <button onClick={copyOutput} className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-200">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy full pitch"}
            </button>
          </SectionCard>

          <div id="roadmap" className="grid gap-6">
            <SectionCard icon={LineChart} title="Execution Roadmap">
              <div className="space-y-3">
                {pitch.roadmap.map((item, index) => (
                  <div key={item} className="flex gap-3 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-300 text-sm font-bold text-slate-950">{index + 1}</div>
                    <p className="text-sm leading-6 text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard icon={ShieldCheck} title="Risk Handling">
              <div className="space-y-3">
                {pitch.risks.map((item) => (
                  <div key={item.risk} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-sm font-semibold text-white">{item.risk}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{item.response}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-10 pb-20">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { icon: Gauge, label: "Scored output", text: "Readiness signals make the pitch feel measurable." },
            { icon: MessageSquareText, label: "Copy-ready", text: "Every section is written for fast reuse." },
            { icon: Clipboard, label: "Structured", text: "No blank page; clear investor flow." },
            { icon: BarChart3, label: "MiMo-ready", text: "Designed for future API reasoning integration." },
          ].map(({ icon: Icon, label, text }) => (
            <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
              <Icon className="h-5 w-5 text-cyan-200" />
              <p className="mt-4 font-semibold text-white">{label}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
