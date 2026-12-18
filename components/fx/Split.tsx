// Splits a line into words (and letters, if asked) so each can be animated on its own.
// Screen readers get the whole sentence once, from the label.
import { Fragment } from "react";

export default function Split({ text, chars, className }: { text: string; chars?: boolean; className?: string }) {
  return (
    <span className={className} aria-label={text} role="text">
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="sw">
            <span className="si">{chars ? [...w].map((c, j) => <span key={j} className="sc">{c}</span>) : w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}
