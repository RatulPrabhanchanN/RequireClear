export function HighlightedText({ text, spans }: { text: string; spans: string[] }) {
  if (spans.length === 0) return <>{text}</>

  const pattern = spans
    .filter(Boolean)
    .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')
  if (!pattern) return <>{text}</>

  const regex = new RegExp(`(${pattern})`, 'gi')
  const parts = text.split(regex)

  return (
    <>
      {parts.map((part, i) =>
        spans.some((s) => s.toLowerCase() === part.toLowerCase()) ? (
          <mark key={i} className="rounded-[2px] bg-bad/15 px-0.5 text-bad">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}
