import { Fragment, useEffect, useRef } from "react";
import { observe } from "./revealObserver";

const HEADINGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

/**
 * Text split into masked words or characters that rise into place.
 * Headings carry the full text as their accessible name (aria-label); other
 * elements get a visually hidden copy, since aria-label is not allowed on
 * paragraphs. The split copy itself is aria-hidden.
 *
 * trigger="load": plays from CSS on first paint (hero).
 * trigger="view": plays once when the element scrolls into view.
 */
export function SplitText({
  as: Tag = "span",
  text,
  by = "word",
  trigger = "view",
  startDelay = 0,
  stagger,
  className = "",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => (trigger === "view" ? observe(ref.current) : undefined), [trigger]);

  const isHeading = typeof Tag === "string" && HEADINGS.has(Tag);
  let unit = 0;
  const style = { "--start": `${startDelay}ms` };
  if (stagger) style["--step"] = `${stagger}ms`;

  return (
    <Tag
      ref={ref}
      {...(isHeading ? { "aria-label": text } : {})}
      data-split={trigger}
      className={`split ${className}`.trim()}
      style={style}
      {...rest}
    >
      {!isHeading && <span className="sr-only">{text}</span>}
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <Fragment key={`${word}-${w}`}>
            {w > 0 && " "}
            <span className="split-word">
              {by === "char" ? (
                [...word].map((char, c) => (
                  <span key={c} className="split-mask">
                    <span className="split-unit" style={{ "--i": unit++ }}>
                      {char}
                    </span>
                  </span>
                ))
              ) : (
                <span className="split-mask">
                  <span className="split-unit" style={{ "--i": unit++ }}>
                    {word}
                  </span>
                </span>
              )}
            </span>
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
