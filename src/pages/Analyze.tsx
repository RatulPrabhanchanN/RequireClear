import { useRef, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  UploadCloud,
  ClipboardPaste,
  Sparkles,
  Loader2,
  Layers,
  AlertCircle
} from 'lucide-react'
import type { PageKey } from '../types/nav'
import { analyzeRequirement, createRequirement, uploadRequirements } from '../services/api'

export function Analyze({
  onNavigate,
}: {
  onNavigate: (p: PageKey, id?: string) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const [text, setText] = useState('')
  const [title, setTitle] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [processing, setProcessing] = useState(false)
  const [stage, setStage] = useState('')
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [extracted, setExtracted] = useState<string[]>([])

  async function run() {
    if (!text.trim()) return
    setProcessing(true)
    setError('')
    setResult(null)

    for (const s of [
      'Parsing document…',
      'Extracting requirement…',
      'Checking ambiguity…',
      'Generating engineering insights…',
    ]) {
      setStage(s)
      await new Promise((r) => setTimeout(r, 400))
    }

    try {
      const r = await analyzeRequirement({
        title: title || 'Untitled requirement',
        text: text.trim(),
      })
      setResult(r)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed.')
    } finally {
      setProcessing(false)
      setStage('')
    }
  }

  async function fileUpload(f: File) {
    setFile(f)
    setError('')
    try {
      const r = await uploadRequirements(f)
      setExtracted(r.requirements || [])
      if ((r.requirements || []).length === 1) setText(r.requirements[0])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not parse this document.')
    }
  }

  async function saveAndOpen() {
    if (!result || !text.trim()) return
    try {
      const created = await createRequirement({
        title: title || 'Imported requirement',
        text: text.trim(),
        module: 'General',
        type: 'functional',
        priority: 'medium',
        author: 'RequireClear',
      })
      await analyzeRequirement({
        requirement_id: created.id,
        title: created.title,
        text: created.text,
      })
      onNavigate('analysis', String(created.id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save requirement.')
    }
  }

  return (
    <div className="mx-auto max-w-6xl animate-fade-up">
      {/* Page Header */}
      <div className="mb-8 max-w-3xl">
        <div className="mb-2.5 inline-flex items-center gap-2 rounded-md bg-cyan-500/[0.1] border border-cyan-500/25 px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          <p className="font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-cyan-300">
            Intake Workspace
          </p>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Analyze requirements
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          Drop a requirements document or paste a statement. RequireClear extracts the engineering signal, identifies ambiguity, and proposes a testable specification.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        {/* Left Column: Input and Upload */}
        <div className="space-y-4">
          <button
            onClick={() => input.current?.click()}
            className="group flex min-h-48 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cyan-500/30 bg-[#0d162a]/70 p-8 text-center transition-all duration-200 hover:border-cyan-400 hover:bg-cyan-500/[0.04] shadow-card"
          >
            <input
              ref={input}
              type="file"
              accept=".pdf,.docx,.txt,.md,.markdown"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && fileUpload(e.target.files[0])}
            />
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <UploadCloud className="h-6 w-6" />
            </div>
            <div className="mt-4 text-sm font-bold text-white">
              {file ? file.name : 'Drop requirements document here'}
            </div>
            <div className="mt-1 text-xs text-muted">
              PDF, DOCX, TXT, Markdown · Click to browse local files
            </div>
            {file && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Document parsed successfully
              </div>
            )}
          </button>

          {extracted.length > 1 && (
            <div className="rounded-2xl border border-line bg-[#0d162a]/90 p-5 shadow-card">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Extracted Requirements
                </span>
                <span className="font-mono text-xs text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
                  {extracted.length} found
                </span>
              </div>
              <div className="max-h-48 space-y-1.5 overflow-auto pr-1">
                {extracted.map((x, i) => (
                  <button
                    key={i}
                    onClick={() => setText(x)}
                    className="w-full rounded-xl p-2.5 text-left text-xs text-muted hover:bg-cyan-500/[0.08] hover:text-white transition flex items-start gap-2 border border-transparent hover:border-cyan-500/20"
                  >
                    <span className="font-mono text-[10px] text-cyan-400 font-bold mt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="line-clamp-2">{x}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-line bg-[#0d162a]/90 p-5 shadow-card">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <ClipboardPaste className="h-4 w-4 text-cyan-400" />
              Or paste statement directly
            </div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Requirement title (optional)"
              className="mb-3 w-full rounded-xl border border-line bg-surface2/80 px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-faint outline-none transition focus:border-cyan-500/50 focus:bg-surface2 focus:ring-2 focus:ring-cyan-500/20"
            />
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
              placeholder="The system shall…"
              className="w-full resize-y rounded-xl border border-line bg-surface2/80 px-3.5 py-3 text-xs leading-relaxed font-medium text-ink placeholder:text-faint outline-none transition focus:border-cyan-500/50 focus:bg-surface2 focus:ring-2 focus:ring-cyan-500/20"
            />
            <button
              disabled={processing || !text.trim()}
              onClick={run}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-3 text-sm font-bold text-[#070c18] shadow-[0_0_20px_rgba(6,182,212,0.25)] transition hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {processing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {stage}
                </>
              ) : (
                <>
                  Analyze with RequireClear <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Results & Insights */}
        <div className="rounded-2xl border border-line bg-[#0d162a]/90 p-6 shadow-card flex flex-col justify-between">
          {error && (
            <div className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs font-semibold text-rose-300 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              {error}
            </div>
          )}

          {!result && !processing ? (
            <div className="flex h-full min-h-[460px] flex-col justify-between">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h2 className="mt-6 text-lg font-bold text-white">What you’ll get</h2>
                <div className="mt-5 space-y-4">
                  {[
                    'Quality score across four engineering dimensions',
                    'Concrete ambiguity, completeness and testability issues',
                    'A rewritten, measurable requirement',
                    'User story + acceptance criteria',
                    'Traceable engineering impact',
                  ].map((x) => (
                    <div key={x} className="flex gap-3 text-xs leading-relaxed text-slate-300 font-medium">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      {x}
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface/50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <FileText className="h-4 w-4 text-cyan-400" />
                  Grounded Output Guarantee
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Suggestions are generated from the supplied requirement text and are designed to be reviewed by an engineer.
                </p>
              </div>
            </div>
          ) : processing ? (
            <div className="flex h-full min-h-[460px] flex-col items-center justify-center text-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/[0.08] shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                <div className="absolute inset-1.5 rounded-full border border-cyan-400/30 animate-pulse-line" />
                <Sparkles className="h-8 w-8 text-cyan-400 animate-pulse" />
              </div>
              <h2 className="mt-6 text-lg font-bold text-white">Analyzing your requirement</h2>
              <p className="mt-2 text-xs font-medium text-cyan-300 font-mono">{stage}</p>
            </div>
          ) : (
            <div className="animate-fade-up">
              <div className="flex items-start justify-between border-b border-line pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-cyan-400">
                    Analysis Complete
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-white">Engineering Quality</h2>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-extrabold text-cyan-400 tracking-tight">
                    {result.quality_score}
                  </div>
                  <div className="text-[10px] text-faint font-mono">out of 100</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {(result.sub_scores || []).map((s: any) => (
                  <div key={s.label} className="rounded-xl border border-line bg-surface2/60 p-3">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-300">{s.label}</span>
                      <span className="font-mono text-cyan-300">{s.value}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-teal-400"
                        style={{ width: `${s.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-line bg-surface/60 p-4">
                <div className="text-[10px] uppercase font-mono font-bold tracking-wider text-cyan-400">
                  Improved Requirement
                </div>
                <p className="mt-2 text-xs leading-relaxed font-medium text-slate-200">
                  {result.improved_text}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {(result.issues || []).slice(0, 4).map((i: any) => (
                  <span
                    key={i.id}
                    className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300"
                  >
                    {i.category}
                  </span>
                ))}
              </div>

              <button
                onClick={saveAndOpen}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-3 text-sm font-bold text-[#070c18] shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:scale-[1.02]"
              >
                Save & open full analysis <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
