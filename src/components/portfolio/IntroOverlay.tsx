import { useEffect, useState } from "react";

const TEXT = "Hello World";
const STEPS: number[] = [];
for (let i = 1; i <= TEXT.length; i++) {
  if (TEXT[i - 1] === " ") continue;
  STEPS.push(i);
}

// Lives for the whole page load: going to a project or job and coming back must not replay the intro.
let introPlayed = false;

/** Full-screen typing intro shown once per page load, then fades away. */
export function IntroOverlay() {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"typing" | "fading" | "done">(introPlayed ? "done" : "typing");

  useEffect(() => {
    if (phase === "done") return;
    introPlayed = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.dispatchEvent(new Event("intro:fading"));
      setPhase("done");
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    // A space is invisible, so typing it as its own step looks like a long pause. Reveal it together with the next letter.
    STEPS.forEach((len, k) => timers.push(setTimeout(() => setN(len), k * 120)));
    const end = (STEPS.length - 1) * 120 + 930;
    timers.push(setTimeout(() => setPhase("fading"), end));
    timers.push(setTimeout(() => window.dispatchEvent(new Event("intro:fading")), end));
    timers.push(setTimeout(() => setPhase("done"), end + 800));
    return () => timers.forEach(clearTimeout);
  }, []);

  if (phase === "done") return null;
  return (
    <div
      aria-hidden="true"
      onClick={() => {
        window.dispatchEvent(new Event("intro:fading"));
        setPhase("done");
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="min-h-[1.2em] font-display text-5xl font-bold text-primary sm:text-7xl">
        {TEXT.slice(0, n)}
        <span className="caret">|</span>
      </div>
      <div className="intro-line mt-8 h-0.5 bg-primary" />
    </div>
  );
}
