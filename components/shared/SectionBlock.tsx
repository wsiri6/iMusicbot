type SectionBlockProps = {
  title: string;
  lines: string[];
  active?: boolean;
};

export function SectionBlock({
  title,
  lines,
  active = false,
}: SectionBlockProps) {
  return (
    <section
      className={`rounded-[0.95rem] border px-3 py-2 ${
        active
          ? "border-[color:var(--highlight)]/40 bg-white/32"
          : "border-black/8 bg-white/18"
      }`}
    >
      <h3 className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
        {title}
      </h3>
      <div className="mt-2 space-y-1.5 text-[0.74rem] leading-4 text-[color:var(--screen-ink)]">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}
