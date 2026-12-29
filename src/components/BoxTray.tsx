import { FIRST_BOX, LAST_BOX } from "@/lib/leitner";

const boxes = Array.from({ length: LAST_BOX }, (_, index) => FIRST_BOX + index);

/** Five slots with the card standing in its box. */
export function BoxTray({ box }: { box: number }) {
  return (
    <div className="flex items-end gap-3">
      <p>
        Box {box} of {LAST_BOX}
      </p>
      <div aria-hidden="true" className="flex items-end gap-1 pb-1">
        {boxes.map((slot) => (
          <span
            key={slot}
            className={`w-6 rounded-xs ${slot === box ? "h-6 bg-accent" : "h-2.5 bg-line"}`}
          />
        ))}
      </div>
    </div>
  );
}
