import { ArrowRight, Check, FileText, GitBranch, Sparkles, ShieldCheck, BarChart3, Layers, Compass, Zap } from 'lucide-react'

function Logo() {
  return (
    <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-teal-400 to-sky-500 shadow-glow">
      <Layers className="h-5 w-5 text-[#070c18]" />
      <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyan-300 ring-2 ring-[#070c18]" />
    </div>
  )
}

const workflow = [
  { n: '01', t: 'Ingest', d: 'Upload or paste requirements in seconds.', icon: FileText },
  { n: '02', t: 'Inspect', d: 'Score clarity, completeness, testability and consistency.', icon: Zap },
  { n: '03', t: 'Improve', d: 'Generate precise recommendations and acceptance criteria.', icon: Sparkles },
  { n: '04', t: 'Trace', d: 'Connect requirements to stories and verification.', icon: GitBranch },
]

const features = [
  { icon: ShieldCheck, t: 'Grounded analysis', d: 'AI suggestions stay tied to the requirement text instead of inventing product facts.' },
  { icon: GitBranch, t: 'Real traceability', d: 'Follow requirement → issue → recommendation → engineering impact.' },
  { icon: BarChart3, t: 'Quality intelligence', d: 'See patterns across teams, modules, issue types, and quality scores.' },
]

export function Landing({ onAnalyze, onDemo }: { onAnalyze: () => void; onDemo: () => void }) {
  return (
    <div className="mesh-bg min-h-screen overflow-hidden text-ink font-sans">
      <div className="pointer-events-none fixed inset-0 grid-bg opacity-30" />
      <div className="pointer-events-none absolute left-[12%] top-20 h-80 w-80 animate-float rounded-full bg-cyan-500/[0.08] blur-[100px]" />
      <div
        className="pointer-events-none absolute right-[10%] top-36 h-96 w-96 animate-float rounded-full bg-teal-500/[0.08] blur-[120px]"
        style={{ animationDelay: '-3s' }}
      />

      {/* Header */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <div className="text-base font-bold tracking-tight text-white">RequireClear</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-400 font-medium">
              Requirements intelligence
            </div>
          </div>
        </div>
        <div className="hidden items-center gap-6 text-xs font-semibold text-muted sm:flex">
          <a href="#workflow" className="hover:text-cyan-300 transition-colors">How it works</a>
          <a href="#features" className="hover:text-cyan-300 transition-colors">Features</a>
          <button
            onClick={onDemo}
            className="rounded-xl border border-line bg-surface/70 px-4 py-2 text-ink hover:border-cyan-500/40 hover:bg-surface2 transition shadow-sm"
          >
            View demo
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-16 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/[0.08] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-teal-400" />
            AI-Assisted Requirements Engineering
          </div>
          <h1 className="text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl text-white">
            <span className="gradient-text">Turn messy requirements</span>
            <br />
            <span>into engineering-ready specs.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            RequireClear finds ambiguity, missing detail, and testability gaps—then turns the signal into clearer requirements, user stories, acceptance criteria, and traceable engineering work.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={onAnalyze}
              className="group flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3.5 text-sm font-bold text-[#070c18] shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] hover:scale-[1.02]"
            >
              Analyze requirements
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={onDemo}
              className="rounded-xl border border-line bg-surface/80 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-cyan-500/40 hover:bg-surface2"
            >
              Explore workspace
            </button>
          </div>
        </div>

        {/* Product Preview Card */}
        <div className="mx-auto mt-20 max-w-5xl">
          <div className="glass rounded-3xl p-2.5 border border-cyan-500/25 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(6,182,212,0.12)]">
            <div className="rounded-[22px] border border-line bg-[#0a1224] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981]" />
                  <span className="font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-cyan-400">
                    Live Quality Workspace
                  </span>
                </div>
                <span className="font-mono text-[11px] text-faint">42 requirements indexed</span>
              </div>
              <div className="grid gap-3 pt-5 sm:grid-cols-4">
                <Metric label="Total requirements" value="42" />
                <Metric label="Verified clear" value="31" good />
                <Metric label="Ambiguity flagged" value="7" warn />
                <Metric label="Critical risk" value="4" bad />
              </div>
              <div className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_.6fr]">
                <div className="rounded-2xl border border-line bg-surface/50 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">REQ-023 · User Authentication</div>
                      <div className="mt-1 text-xs text-muted">Needs clarification · High priority</div>
                    </div>
                    <div className="font-mono text-lg font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-lg">
                      56
                    </div>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface2 border border-line">
                    <div className="h-full w-[56%] rounded-full bg-gradient-to-r from-amber-400 to-orange-400" />
                  </div>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                    <Mini title="Problem" text="Session expiration is unspecified." />
                    <Mini title="Impact" text="Inconsistent session handling." />
                    <Mini title="Recommendation" text="Define timeout + refresh behavior." />
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-gradient-to-br from-cyan-500/[0.08] to-teal-500/[0.08] p-5 flex flex-col justify-between">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-bold text-white">Quality Distribution</span>
                      <BarChart3 className="h-4 w-4 text-cyan-400" />
                    </div>
                    <div className="flex h-28 items-end gap-2 pt-2">
                      {[38, 62, 82, 54, 92, 70, 44, 58, 76, 88, 66, 48].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-500/20 to-teal-400/80 transition hover:to-cyan-300"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 flex justify-between text-[10px] text-faint font-mono">
                    <span>Low quality</span>
                    <span>High quality</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Workflow Section */}
        <section id="workflow" className="mx-auto mt-32 max-w-6xl">
          <div className="mb-12 text-center">
            <p className="font-mono text-[10px] uppercase font-bold tracking-[0.18em] text-cyan-400">
              One workflow, four signals
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              From raw text to engineering clarity.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {workflow.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.n}
                  className="rounded-2xl border border-line bg-surface/60 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-surface2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-cyan-400">{item.n}</span>
                    <Icon className="h-4 w-4 text-cyan-400" />
                  </div>
                  <h3 className="mt-8 text-sm font-bold text-white">{item.t}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted">{item.d}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="mx-auto mt-28 max-w-6xl">
          <div className="grid gap-4 lg:grid-cols-3">
            {features.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.t}
                  className="rounded-2xl border border-line bg-surface/60 p-6 transition-all duration-200 hover:border-cyan-500/30 hover:bg-surface2"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/[0.1] border border-cyan-500/20 text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-white">{item.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.d}</p>
                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Built for engineering review
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom Banner */}
        <div className="mx-auto mt-28 max-w-4xl rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/[0.08] via-surface to-teal-500/[0.05] p-8 text-center sm:p-12 shadow-card">
          <p className="font-mono text-[10px] uppercase font-bold tracking-[0.18em] text-cyan-400">
            Ready when requirements are messy
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
            Make ambiguity visible.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
            Give your team a requirement they can build, test, and trace—not another paragraph to interpret.
          </p>
          <button
            onClick={onAnalyze}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3.5 text-sm font-bold text-[#070c18] shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:scale-[1.02]"
          >
            Start analyzing <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  )
}

function Metric({
  label,
  value,
  good,
  warn,
  bad,
}: {
  label: string
  value: string
  good?: boolean
  warn?: boolean
  bad?: boolean
}) {
  return (
    <div className="rounded-xl border border-line bg-surface/60 p-4">
      <div className="text-[11px] font-medium text-faint">{label}</div>
      <div
        className={`mt-2 text-2xl font-extrabold ${
          good
            ? 'text-emerald-400'
            : warn
            ? 'text-amber-400'
            : bad
            ? 'text-rose-400'
            : 'text-white'
        }`}
      >
        {value}
      </div>
    </div>
  )
}

function Mini({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-line/60 bg-surface2/60 p-3">
      <div className="text-[10px] uppercase font-mono font-bold tracking-wider text-cyan-400/90">
        {title}
      </div>
      <div className="mt-1.5 text-xs leading-snug text-muted">{text}</div>
    </div>
  )
}
