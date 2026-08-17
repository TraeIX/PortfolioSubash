"use client";

/**
 * Splits a word into individual lifting letter spans. Each letter is its own
 * inline-block box so the hover lift can transform it independently without
 * touching the surrounding layout or the heading's typography.
 */
function LiftLetters({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="lift-letter">
          {ch}
        </span>
      ))}
    </>
  );
}

export default function ContactHeading() {
  return (
    <h2
      className="display uppercase text-[clamp(2.25rem,14cqw,9.5rem)] text-neutral-900 mt-10"
      onMouseOver={(e) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        (e.target as HTMLElement).closest('.lift-letter')?.classList.add('is-lifted');
      }}
      onMouseOut={(e) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        (e.target as HTMLElement).closest('.lift-letter')?.classList.remove('is-lifted');
      }}
    >
      <LiftLetters text="Let's" />{' '}
      <LiftLetters text="Work" />
      <br />
      <LiftLetters text="Together" />
      <span className="text-emerald-600">
        <LiftLetters text="." />
      </span>
    </h2>
  );
}
