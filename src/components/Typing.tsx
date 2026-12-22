import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./useMotion";

export default function Typing({ words }: { words: readonly string[] }) {
  const reduced = usePrefersReducedMotion();
  const [wi, setWi] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const word = words[wi];
    let t: number;
    if (!deleting && text === word) t = window.setTimeout(() => setDeleting(true), 1700);
    else if (deleting && text === "") {
      t = window.setTimeout(() => {
        setDeleting(false);
        setWi((i) => (i + 1) % words.length);
      }, 250);
    } else {
      t = window.setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 32 : 68,
      );
    }
    return () => window.clearTimeout(t);
  }, [text, deleting, wi, words, reduced]);

  if (reduced) {
    return <span className="typing">{words[0]}</span>;
  }
  return (
    <span className="typing">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {text}
        <span className="caret" />
      </span>
    </span>
  );
}
