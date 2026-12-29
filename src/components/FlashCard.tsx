import type { Ref } from "react";

type Props = { front: string; back: string; flipped: boolean; ref?: Ref<HTMLDivElement> };

export function FlashCard({ front, back, flipped, ref }: Props) {
  return (
    <div ref={ref} tabIndex={-1} className="flip rounded-2xl">
      <div className="flip-inner" data-flipped={flipped}>
        <Face side="Question" text={front} hidden={flipped} />
        <Face side="Answer" text={back} hidden={!flipped} />
      </div>
    </div>
  );
}

function Face({ side, text, hidden }: { side: "Question" | "Answer"; text: string; hidden: boolean }) {
  const size = text.length > 80 ? "text-xl sm:text-2xl" : "text-3xl sm:text-4xl";
  return (
    <div
      aria-hidden={hidden}
      className={`flip-face flex min-h-72 flex-col rounded-2xl border border-line bg-card shadow-[0_2px_0_var(--color-line)] sm:min-h-80 ${side === "Answer" ? "flip-back" : ""}`}
    >
      <p className="border-b-2 border-accent px-5 py-3 text-base text-muted">{side}</p>
      <p
        className={`m-auto px-5 py-6 text-center leading-snug text-pretty whitespace-pre-line wrap-anywhere ${size}`}
      >
        {text}
      </p>
    </div>
  );
}
