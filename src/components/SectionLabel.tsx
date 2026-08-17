export default function SectionLabel({ num, title }: { num: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3 mb-10 md:mb-14">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700">{num}</span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">/ {title}</span>
    </div>
  );
}
