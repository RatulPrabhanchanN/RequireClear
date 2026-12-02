import { FormEvent, useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Loader2,
  Sparkles
} from 'lucide-react'

import { PageHeader, Card, CardHeader } from '../components/ui/Primitives'
import {
  analyzeRequirement,
  createRequirement
} from '../services/api'

import type { PageKey } from '../types/nav'

type Props = {
  onNavigate: (page: PageKey, id?: string) => void
}

export function NewRequirement({
  onNavigate
}: Props) {

  const [title, setTitle] =
    useState('')

  const [text, setText] =
    useState('')

  const [module, setModule] =
    useState('Authentication')

  const [type, setType] =
    useState('Functional')

  const [priority, setPriority] =
    useState('Medium')

  const [saving, setSaving] =
    useState(false)

  const [error, setError] =
    useState('')

  const [success, setSuccess] =
    useState(false)

  async function handleSubmit(
    event: FormEvent
  ) {

    event.preventDefault()

    const cleanTitle =
      title.trim()

    const cleanText =
      text.trim()

    if (!cleanTitle) {
      setError(
        'Please enter a requirement title.'
      )
      return
    }

    if (!cleanText) {
      setError(
        'Please describe the requirement before submitting.'
      )
      return
    }

    if (cleanText.length < 10) {
      setError(
        'Requirement description should contain a little more detail.'
      )
      return
    }

    setSaving(true)
    setError('')
    setSuccess(false)

    try {

      /*
       * Step 1:
       * Create the requirement.
       */

      const created =
        await createRequirement({
          title: cleanTitle,
          text: cleanText,
          module,
          type,
          priority
        })

      /*
       * Step 2:
       * Run analysis immediately.
       *
       * If AI analysis fails, the requirement
       * still exists. We do NOT delete it or
       * block the user from opening it.
       */

      try {

        await analyzeRequirement({
          requirement_id:
            created.id,

          refId:
            created.ref_id,

          title:
            created.title,

          text:
            created.text
        })

      } catch {
        /*
         * Analysis is intentionally non-blocking.
         * The Analysis page can retry it later.
         */
      }

      setSuccess(true)

      /*
       * Small delay makes the success state
       * visible instead of instantly switching pages.
       */

      window.setTimeout(() => {

        onNavigate(
          'analysis',
          String(created.id)
        )

      }, 500)

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : 'Unable to create the requirement.'
      )

    } finally {

      setSaving(false)

    }
  }

  return (
    <div className="animate-fade-up">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <PageHeader
        eyebrow="Requirements · intake"
        title="New Requirement"
        description="Capture a requirement and let RequireClear turn it into an engineering-ready specification."
        action={
          <button
            type="button"
            onClick={() =>
              onNavigate(
                'requirements'
              )
            }
            className="
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-white/[.08]
              bg-white/[.025]
              px-3 py-2
              text-xs
              text-muted
              transition
              hover:bg-white/[.06]
              hover:text-white
            "
          >

            <ArrowLeft
              className="h-3.5 w-3.5"
            />

            Back to requirements

          </button>
        }
      />

      <div
        className="
          grid
          grid-cols-1
          gap-4
          xl:grid-cols-[minmax(0,1fr)_340px]
        "
      >

        {/* =================================================
            FORM
        ================================================== */}

        <Card
          glass
          className="overflow-hidden"
        >

          <CardHeader
            title="Requirement details"
            subtitle="Describe the intended behavior as clearly as possible."
            action={
              <FileText
                className="
                  h-4 w-4
                  text-sky-300
                "
              />
            }
          />

          <form
            onSubmit={handleSubmit}
            className="p-5"
          >

            {/* TITLE */}

            <div className="mb-5">

              <label
                htmlFor="req-title"
                className="
                  mb-2
                  block
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[.14em]
                  text-faint
                "
              >
                Requirement title
              </label>

              <input
                id="req-title"
                value={title}
                onChange={event =>
                  setTitle(
                    event.target.value
                  )
                }
                placeholder="e.g. Password reset via verified email"
                disabled={saving}
                className="
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-white/[.08]
                  bg-white/[.025]
                  px-4
                  text-sm
                  text-white
                  outline-none
                  transition
                  placeholder:text-faint
                  focus:border-sky-400/30
                  focus:bg-white/[.04]
                  disabled:opacity-50
                "
              />

            </div>

            {/* DESCRIPTION */}

            <div className="mb-5">

              <div
                className="
                  mb-2
                  flex
                  items-center
                  justify-between
                "
              >

                <label
                  htmlFor="req-description"
                  className="
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[.14em]
                    text-faint
                  "
                >
                  Requirement description
                </label>

                <span
                  className="
                    text-[9px]
                    text-faint
                  "
                >
                  {text.length} characters
                </span>

              </div>

              <textarea
                id="req-description"
                value={text}
                onChange={event =>
                  setText(
                    event.target.value
                  )
                }
                placeholder="Describe what the system should do, who uses it, when it happens, and what outcome is expected..."
                disabled={saving}
                rows={10}
                className="
                  w-full
                  resize-y
                  rounded-2xl
                  border
                  border-white/[.08]
                  bg-white/[.025]
                  px-4 py-3
                  text-[13px]
                  leading-7
                  text-white
                  outline-none
                  transition
                  placeholder:text-faint
                  focus:border-sky-400/30
                  focus:bg-white/[.04]
                  disabled:opacity-50
                "
              />

              <p
                className="
                  mt-2
                  text-[10px]
                  leading-5
                  text-faint
                "
              >
                Tip: Include the actor, expected behavior,
                conditions and measurable outcome. RequireClear
                will identify missing or ambiguous details.
              </p>

            </div>

            {/* OPTIONS */}

            <div
              className="
                grid
                grid-cols-1
                gap-4
                md:grid-cols-3
              "
            >

              <FieldSelect
                label="Module"
                value={module}
                onChange={setModule}
                disabled={saving}
                options={[
                  'Authentication',
                  'Payments',
                  'Dashboard',
                  'User Management',
                  'Notifications',
                  'Reports',
                  'Search',
                  'API',
                  'Other'
                ]}
              />

              <FieldSelect
                label="Requirement type"
                value={type}
                onChange={setType}
                disabled={saving}
                options={[
                  'Functional',
                  'Non-functional',
                  'Business',
                  'Technical',
                  'Security'
                ]}
              />

              <FieldSelect
                label="Priority"
                value={priority}
                onChange={setPriority}
                disabled={saving}
                options={[
                  'Low',
                  'Medium',
                  'High',
                  'Critical'
                ]}
              />

            </div>

            {/* ERROR */}

            {error && (
              <div
                className="
                  mt-5
                  rounded-2xl
                  border
                  border-bad/20
                  bg-bad/[.06]
                  px-4 py-3
                  text-xs
                  leading-5
                  text-bad
                "
              >
                {error}
              </div>
            )}

            {/* SUCCESS */}

            {success && (
              <div
                className="
                  mt-5
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-good/20
                  bg-good/[.05]
                  px-4 py-3
                  text-xs
                  text-good
                "
              >

                <CheckCircle2
                  className="h-4 w-4"
                />

                Requirement created.
                Opening analysis...

              </div>
            )}

            {/* SUBMIT */}

            <div
              className="
                mt-6
                flex
                flex-col-reverse
                gap-3
                sm:flex-row
                sm:items-center
                sm:justify-end
              "
            >

              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  onNavigate(
                    'requirements'
                  )
                }
                className="
                  rounded-xl
                  border
                  border-white/[.08]
                  bg-white/[.025]
                  px-4 py-2.5
                  text-xs
                  font-semibold
                  text-muted
                  transition
                  hover:bg-white/[.06]
                  hover:text-white
                  disabled:opacity-40
                "
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving || success}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-sky-400
                  to-violet-400
                  px-5 py-2.5
                  text-xs
                  font-bold
                  text-[#050811]
                  shadow-[0_0_30px_rgba(99,102,241,.18)]
                  transition
                  hover:-translate-y-0.5
                  hover:shadow-[0_0_40px_rgba(99,102,241,.3)]
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >

                {saving ? (
                  <Loader2
                    className="
                      h-3.5 w-3.5
                      animate-spin
                    "
                  />
                ) : (
                  <Sparkles
                    className="
                      h-3.5 w-3.5
                    "
                  />
                )}

                {saving
                  ? 'Creating...'
                  : 'Create & Analyze'}

              </button>

            </div>

          </form>

        </Card>

        {/* =================================================
            SIDE PANEL
        ================================================== */}

        <div className="space-y-4">

          <Card
            glass
            className="overflow-hidden"
          >

            <CardHeader
              title="What happens next?"
              subtitle="RequireClear automatically prepares the requirement for engineering review."
            />

            <div className="space-y-1 p-4">

              <Step
                number="01"
                title="Create"
                description="Your requirement is saved to the workspace."
              />

              <Step
                number="02"
                title="Analyze"
                description="RequireClear evaluates clarity, completeness, testability and consistency."
              />

              <Step
                number="03"
                title="Improve"
                description="The system generates clarification guidance and an improved specification."
              />

              <Step
                number="04"
                title="Handoff"
                description="A user story and acceptance criteria are prepared for engineering."
              />

            </div>

          </Card>

          <Card
            glass
            className="
              overflow-hidden
              border-violet-400/10
            "
          >

            <div className="p-5">

              <div
                className="
                  flex
                  h-9 w-9
                  items-center
                  justify-center
                  rounded-xl
                  bg-gradient-to-br
                  from-sky-400/15
                  to-violet-400/15
                "
              >

                <Sparkles
                  className="
                    h-4 w-4
                    text-violet-200
                  "
                />

              </div>

              <h3
                className="
                  mt-4
                  text-sm
                  font-semibold
                "
              >
                Write for the analyzer
              </h3>

              <p
                className="
                  mt-2
                  text-[11px]
                  leading-6
                  text-muted
                "
              >
                Avoid vague phrases such as
                “fast”, “easy to use” or
                “as soon as possible”. Give
                RequireClear something measurable
                to evaluate.
              </p>

              <div
                className="
                  mt-4
                  rounded-xl
                  border
                  border-white/[.06]
                  bg-white/[.025]
                  p-3
                "
              >

                <p
                  className="
                    text-[9px]
                    uppercase
                    tracking-[.12em]
                    text-faint
                  "
                >
                  Example
                </p>

                <p
                  className="
                    mt-2
                    text-[10px]
                    leading-5
                    text-muted
                  "
                >
                  “When a customer requests a
                  password reset, the system
                  shall send a verification link
                  to the registered email address
                  and expire the link after 15
                  minutes.”
                </p>

              </div>

            </div>

          </Card>

        </div>

      </div>

    </div>
  )
}

/* =========================================================
   SELECT FIELD
========================================================= */

function FieldSelect({
  label,
  value,
  onChange,
  options,
  disabled
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
  disabled?: boolean
}) {

  return (
    <div>

      <label
        className="
          mb-2
          block
          text-[10px]
          font-semibold
          uppercase
          tracking-[.14em]
          text-faint
        "
      >
        {label}
      </label>

      <select
        value={value}
        onChange={event =>
          onChange(
            event.target.value
          )
        }
        disabled={disabled}
        className="
          h-10
          w-full
          appearance-none
          rounded-xl
          border
          border-white/[.08]
          bg-[#080d18]
          px-3
          text-xs
          text-white
          outline-none
          transition
          focus:border-sky-400/30
          disabled:opacity-50
        "
      >

        {options.map(option => (
          <option
            key={option}
            value={option}
            className="bg-[#080d18]"
          >
            {option}
          </option>
        ))}

      </select>

    </div>
  )
}

/* =========================================================
   PROCESS STEP
========================================================= */

function Step({
  number,
  title,
  description
}: {
  number: string
  title: string
  description: string
}) {

  return (
    <div
      className="
        flex
        gap-3
        rounded-xl
        p-3
        transition
        hover:bg-white/[.025]
      "
    >

      <div
        className="
          flex
          h-7 w-7
          shrink-0
          items-center
          justify-center
          rounded-lg
          border
          border-white/[.07]
          bg-white/[.025]
          font-mono
          text-[8px]
          text-sky-300
        "
      >
        {number}
      </div>

      <div>

        <p
          className="
            text-xs
            font-semibold
          "
        >
          {title}
        </p>

        <p
          className="
            mt-1
            text-[10px]
            leading-5
            text-faint
          "
        >
          {description}
        </p>

      </div>

    </div>
  )
}