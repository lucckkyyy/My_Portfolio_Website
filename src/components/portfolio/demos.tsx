import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- helpers ---------- */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

type Pt = { t: number; x: number; y: number };
function cursorAt(t: number, pts: Pt[]) {
  if (t <= pts[0].t) return pts[0];
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i].t) {
      const a = pts[i - 1], b = pts[i];
      const k = ease(clamp((t - a.t) / (b.t - a.t)));
      return { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) };
    }
  }
  return pts[pts.length - 1];
}
const pressedAt = (t: number, clicks: number[]) => clicks.some((c) => t >= c && t < c + 160);

/** Plays 0..total ms in a loop while on screen. ?demoT=1234 in the address freezes it at that time. */
export function useClock(total: number, restartKey: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  useEffect(() => {
    const frozen = new URLSearchParams(window.location.search).get("demoT");
    if (frozen !== null) { setT(Number(frozen)); return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setT(total * 0.8); return; }
    let raf = 0, start = 0, visible = false;
    const tick = (now: number) => {
      if (!start) start = now;
      setT((now - start) % total);
      raf = requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { start = 0; raf = requestAnimationFrame(tick); }
    }, { threshold: 0.35 });
    if (ref.current) obs.observe(ref.current);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [total, restartKey]);
  return { ref, t };
}

/** A 1600 x 1000 canvas scaled to fill its parent. */
function Stage({ children, bg }: { children: ReactNode; bg: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.5);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setS(el.clientWidth / 1600));
    setS(el.clientWidth / 1600);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden" style={{ background: bg }}>
      <div style={{ width: 1600, height: 1000, transform: `scale(${s})`, transformOrigin: "0 0", position: "relative" }}>{children}</div>
    </div>
  );
}

function Cursor({ x, y, down }: { x: number; y: number; down: boolean }) {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" style={{ position: "absolute", left: x - 4, top: y - 3, transform: `scale(${down ? 0.86 : 1})`, transformOrigin: "4px 3px", pointerEvents: "none", filter: "drop-shadow(0 3px 4px rgba(0,0,0,.35))", zIndex: 50 }}>
      <path d="M5 3l14 8-6.2 1.6L9.6 19z" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Amazon recommender ---------- */
const QUERY = "Find me noise-cancelling headphones under $100 with good battery life.";
const PRODUCTS = [
  { n: "Wireless Noise-Cancelling Headphones", p: "$89.99", r: "★ 4.6 (12.4k)", k: "over" },
  { n: "Over-Ear Studio Headphones", p: "$64.50", r: "★ 4.5 (8.1k)", k: "over" },
  { n: "Compact Bluetooth Earbuds", p: "$39.99", r: "★ 4.4 (21.7k)", k: "buds" },
] as const;
const AMZ_TOTAL = 8000;

function ProductIcon({ k }: { k: string }) {
  return (
    <svg viewBox="0 0 64 64" width="96" height="96" fill="none" stroke="#6b5f45" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {k === "over" ? (
        <>
          <path d="M12 38V30a20 20 0 0 1 40 0v8" />
          <rect x="8" y="36" width="10" height="16" rx="4" fill="#6b5f45" fillOpacity=".25" />
          <rect x="46" y="36" width="10" height="16" rx="4" fill="#6b5f45" fillOpacity=".25" />
        </>
      ) : (
        <>
          <rect x="14" y="14" width="14" height="22" rx="7" fill="#6b5f45" fillOpacity=".25" />
          <rect x="36" y="14" width="14" height="22" rx="7" fill="#6b5f45" fillOpacity=".25" />
          <path d="M21 36v14M43 36v14" />
        </>
      )}
    </svg>
  );
}

function AmazonDemo({ t }: { t: number }) {
  const chars = Math.floor(clamp((t - 1400) / 2100) * QUERY.length);
  const typed = QUERY.slice(0, chars);
  const typing = t >= 1300 && t < 4300 && chars < QUERY.length;
  const focus = t >= 1250;
  const asked = t >= 4350;
  const loading = t >= 4350 && t < 5000;
  const ans = prog(t, 4950, 5450);
  const cur = cursorAt(t, [
    { t: 0, x: 1380, y: 640 }, { t: 1150, x: 640, y: 272 }, { t: 3800, x: 700, y: 276 },
    { t: 4300, x: 1262, y: 272 }, { t: 5200, x: 1300, y: 420 }, { t: 6400, x: 1380, y: 700 }, { t: 8000, x: 1380, y: 700 },
  ]);
  return (
    <>
      <div style={{ position: "absolute", top: 70, width: "100%", textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 600, fontSize: 54, letterSpacing: "-0.02em", color: "#1b1b1b" }}>What are you shopping for?</div>
      <div style={{ position: "absolute", top: 142, width: "100%", textAlign: "center", fontSize: 21, color: "#7a746a" }}>Describe it in plain English and get matches from 500K+ listings.</div>
      <div style={{ position: "absolute", left: 260, top: 224, width: 1080, height: 94, borderRadius: 999, background: "#fff", border: `2px solid ${focus ? "#1b1b1b" : "#e3ded3"}`, boxShadow: "0 10px 34px #0000000f", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px 0 40px", fontSize: 25, color: "#1b1b1b", transition: "border-color .2s" }}>
        <span>
          {typed || <span style={{ color: "#a39d90" }}>{t < 1300 ? "Ask about any product…" : ""}</span>}
          {(typing || (focus && !asked && chars === 0)) && <span style={{ borderLeft: "2px solid #1b1b1b", marginLeft: 2 }} />}
        </span>
        <span style={{ background: pressedAt(t, [4300]) ? "#000" : "#1b1b1b", color: "#fff", borderRadius: 99, padding: "14px 30px", fontSize: 20, transform: pressedAt(t, [4300]) ? "scale(.94)" : "none" }}>Ask</span>
      </div>
      <div style={{ position: "absolute", left: 260, top: 342, display: "flex", gap: 12 }}>
        {["Under $100", "Long battery life", "Noise cancelling", "Top rated"].map((c) => (
          <span key={c} style={{ fontSize: 17, background: "#ebe6da", color: "#4a443a", padding: "10px 18px", borderRadius: 99 }}>{c}</span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 260, top: 416, width: 1080, minHeight: 130, background: "#fff", border: "2px solid #e3ded3", borderRadius: 26, padding: "26px 34px", fontSize: 24, lineHeight: 1.55, color: "#3a362f", opacity: asked ? 1 : 0.0, transform: asked ? "none" : "translateY(10px)" }}>
        <div style={{ color: "#9a9486", fontSize: 15, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Answer</div>
        {loading ? (
          <span style={{ color: "#9a9486" }}>Searching 500K+ listings{".".repeat(1 + (Math.floor(t / 180) % 3))}</span>
        ) : (
          <span style={{ opacity: ans }}>Here are three strong matches from the listings. All are under $100, and each reviewer set highlights long battery life:</span>
        )}
      </div>
      <div style={{ position: "absolute", left: 260, top: 598, width: 1080, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
        {PRODUCTS.map((p, i) => {
          const k = ease(prog(t, 5450 + i * 280, 5950 + i * 280));
          return (
            <div key={p.n} style={{ color: "#1b1b1b", background: "#fff", border: "2px solid #e3ded3", borderRadius: 26, overflow: "hidden", opacity: k, transform: `translateY(${(1 - k) * 36}px)` }}>
              <div style={{ height: 190, background: "linear-gradient(135deg,#ece6d8,#dcd3bf)", display: "grid", placeItems: "center" }}><ProductIcon k={p.k} /></div>
              <div style={{ padding: "20px 24px" }}>
                <div style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.3, minHeight: 56 }}>{p.n}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#7a746a", fontSize: 17, marginTop: 10 }}><b style={{ fontSize: 26, color: "#1b1b1b" }}>{p.p}</b><span>{p.r}</span></div>
              </div>
            </div>
          );
        })}
      </div>
      <Cursor x={cur.x} y={cur.y} down={pressedAt(t, [1250, 4300])} />
    </>
  );
}

/* ---------- HealthNet (Packet Tracer) ---------- */
const HN_TOTAL = 8000;
const HN_S = 1600 / 1512; // screenshot -> canvas
const HN_OFF = (1000 - 812 * HN_S) / 2;
const X = (x: number) => x * HN_S;
const Y = (y: number) => HN_OFF + y * HN_S;
type P2 = [number, number];
const PATH_OK: P2[] = [[437, 498], [540, 378], [744, 318], [927, 327], [921, 492]];
const PATH_DENY: P2[] = [[878, 597], [762, 435], [744, 318]];

function along(path: P2[], k: number): P2 {
  const lens = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  let d = k * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i]) { const f = d / lens[i]; return [mix(path[i][0], path[i + 1][0], f), mix(path[i][1], path[i + 1][1], f)]; }
    d -= lens[i];
  }
  return path[path.length - 1];
}

function Envelope({ x, y, tone }: { x: number; y: number; tone: string }) {
  return (
    <svg width="46" height="34" viewBox="0 0 23 17" style={{ position: "absolute", left: x - 23, top: y - 17, filter: "drop-shadow(0 2px 3px rgba(0,0,0,.4))" }}>
      <rect x="1" y="1" width="21" height="15" rx="1.5" fill={tone} stroke="#6b4a00" strokeWidth="1.2" />
      <path d="M1.5 2l10 8 10-8" fill="none" stroke="#6b4a00" strokeWidth="1.2" />
    </svg>
  );
}

function Ring({ x, y, a }: { x: number; y: number; a: number }) {
  if (a <= 0) return null;
  return <div style={{ position: "absolute", left: x - 38, top: y - 38, width: 76, height: 76, borderRadius: "50%", border: "4px solid #f59e0b", opacity: a, boxShadow: "0 0 16px #f59e0b88" }} />;
}

function Toast({ x, y, ok, text, a }: { x: number; y: number; ok: boolean; text: string; a: number }) {
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, ${(1 - a) * 10}px)`, opacity: a, background: ok ? "#e7f6ea" : "#fdeaea", border: `3px solid ${ok ? "#2e9e48" : "#d23a3a"}`, color: ok ? "#14532d" : "#7f1d1d", borderRadius: 12, padding: "10px 20px", fontFamily: "Segoe UI, Inter, sans-serif", fontSize: 24, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 6px 18px rgba(0,0,0,.2)" }}>
      {ok ? "✓ " : "✕ "}{text}
    </div>
  );
}

function HealthNetDemo({ t }: { t: number }) {
  const tool = [X(289), Y(85)];
  const clin = [X(437), Y(498)], ehr = [X(921), Y(492)], rogue = [X(878), Y(597)];
  const cur = cursorAt(t, [
    { t: 0, x: X(1000), y: Y(250) }, { t: 700, x: tool[0], y: tool[1] }, { t: 1300, x: clin[0], y: clin[1] },
    { t: 1900, x: ehr[0], y: ehr[1] }, { t: 3300, x: X(1000), y: Y(420) }, { t: 3900, x: tool[0], y: tool[1] },
    { t: 4500, x: rogue[0], y: rogue[1] }, { t: 5100, x: ehr[0], y: ehr[1] }, { t: 6500, x: X(1000), y: Y(420) }, { t: 8000, x: X(1000), y: Y(420) },
  ]);
  const clicks = [750, 1350, 1950, 3950, 4550, 5150];
  const k1 = prog(t, 2000, 3400);
  const p1 = along(PATH_OK, ease(k1));
  const k2 = prog(t, 5250, 6350);
  const p2 = along(PATH_DENY, ease(k2));
  const row1 = prog(t, 3400, 3600), row2 = prog(t, 6350, 6550);
  const hl = (a: number, b: number) => (t >= a && t < b ? 1 : 0);
  return (
    <>
      <img src="/images/healthnet-topology.webp" alt="" width={1600} height={Math.round(812 * HN_S)} style={{ position: "absolute", left: 0, top: HN_OFF, width: 1600 }} draggable={false} />
      {/* last-status table drawn over the empty one */}
      <div style={{ position: "absolute", left: X(726), top: Y(705), width: 1600 - X(726), height: 1000 - Y(705), background: "#fff", fontFamily: "Segoe UI, Arial, sans-serif", fontSize: 19, color: "#111" }}>
        <div style={{ display: "grid", gridTemplateColumns: "54px 140px 140px 150px 90px", color: "#333", borderBottom: "1px solid #c9c9c9", padding: "4px 0 4px 8px", fontWeight: 600 }}><span>Fire</span><span>Last Status</span><span>Source</span><span>Destination</span><span>Type</span></div>
        {[{ a: row1, ok: true, s: "CLIN-PC", d: "EHR-SRV" }, { a: row2, ok: false, s: "ROGUE-PC", d: "EHR-SRV" }].map((r) => (
          <div key={r.s} style={{ display: "grid", gridTemplateColumns: "54px 140px 140px 150px 90px", padding: "5px 0 5px 8px", opacity: r.a, borderBottom: "1px solid #eee" }}>
            <span><i style={{ display: "inline-block", width: 16, height: 16, borderRadius: 3, background: r.ok ? "#2e9e48" : "#d23a3a", verticalAlign: "middle" }} /></span>
            <span style={{ color: r.ok ? "#14532d" : "#b91c1c", fontWeight: 600 }}>{r.ok ? "Successful" : "Failed"}</span><span>{r.s}</span><span>{r.d}</span><span>ICMP</span>
          </div>
        ))}
      </div>
      <Ring x={clin[0]} y={clin[1]} a={hl(1350, 3400) * (0.6 + 0.4 * Math.sin(t / 120))} />
      <Ring x={ehr[0]} y={ehr[1]} a={hl(1950, 3400) * (0.6 + 0.4 * Math.sin(t / 120))} />
      <Ring x={rogue[0]} y={rogue[1]} a={hl(4550, 6400) * (0.6 + 0.4 * Math.sin(t / 120))} />
      {k1 > 0 && k1 < 1 && <Envelope x={X(p1[0])} y={Y(p1[1])} tone="#fbbf24" />}
      {k2 > 0 && k2 < 1 && <Envelope x={X(p2[0])} y={Y(p2[1])} tone="#fbbf24" />}
      <Toast x={X(921)} y={Y(552)} ok text="Allowed: reached EHR-SRV" a={ease(prog(t, 3400, 3700)) * (t < 6400 ? 1 : 0.0)} />
      <Toast x={X(744)} y={Y(268)} ok={false} text="Denied by ACL" a={ease(prog(t, 6350, 6650))} />
      <Cursor x={cur.x} y={cur.y} down={pressedAt(t, clicks)} />
    </>
  );
}

/* ---------- PLC pump controller (operator screen) ---------- */
const PLC_TOTAL = 8000;
const FONT = "Segoe UI, Arial, sans-serif";
const MONO = "Consolas, 'Courier New', monospace";

function Pump({ x, y, state, name, role }: { x: number; y: number; state: "run" | "stop" | "fault"; name: string; role: string }) {
  const fill = state === "run" ? "#3f9b4e" : state === "fault" ? "#c9362c" : "#9aa0a6";
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r="58" fill={fill} stroke="#3a3f44" strokeWidth="4" />
      <path d="M-22 -26 L40 0 L-22 26 Z" fill="#fff" stroke="#3a3f44" strokeWidth="2.5" transform="rotate(-90)" />
      <text y="90" textAnchor="middle" fontFamily={FONT} fontSize="26" fontWeight="700" fill="#14181c">{name}</text>
      <rect x="-82" y="100" width="164" height="36" fill="#f4f5f6" stroke="#6e757b" strokeWidth="2" />
      <text y="126" textAnchor="middle" fontFamily={FONT} fontSize="22" fontWeight="700" fill={state === "run" ? "#1f6b2c" : state === "fault" ? "#b3261e" : "#4b5157"}>{state === "run" ? "RUNNING" : state === "fault" ? "FAULT" : "STANDBY"}</text>
      <text y="160" textAnchor="middle" fontFamily={FONT} fontSize="20" fill="#3a4046">{role}</text>
    </g>
  );
}

function PlcDemo({ t }: { t: number }) {
  const failAt = 2300, takeAt = 3100, ackAt = 5300;
  const failed = t >= failAt;
  const p2on = t >= takeAt;
  const flow = failed ? mix(0, 38.4, ease(prog(t, takeAt, 4300))) * (t >= failAt ? 1 : 1) : 38.6;
  const flowDrop = failed && t < takeAt ? mix(38.6, 0, ease(prog(t, failAt, failAt + 500))) : flow;
  const level = 72.4 - (t / 8000) * 0.8;
  const flash = failed && t < ackAt ? Math.floor(t / 350) % 2 === 0 : false;
  const acked = t >= ackAt;
  const delivered = Math.round(3620 + (t / 8000) * 60);
  const cur = cursorAt(t, [
    { t: 0, x: 1500, y: 880 }, { t: 1100, x: 1360, y: 720 }, { t: 2200, x: 1356, y: 724 },
    { t: 3400, x: 1250, y: 560 }, { t: 5100, x: 1262, y: 822 }, { t: 6300, x: 1300, y: 900 }, { t: 8000, x: 1300, y: 900 },
  ]);
  const flowShow = failed && t < takeAt ? flowDrop : flow;
  const rows = [
    ...(failed ? [{ time: "14:32:10", tag: "P101_FAULT", desc: "Pump P-101 failed - latched", state: acked ? "ACK" : "UNACK", a: ease(prog(t, failAt, failAt + 300)), red: true }] : []),
    ...(p2on ? [{ time: "14:32:11", tag: "LEAD_SWAP", desc: "Lead changed to P-102 (standby started)", state: "NORMAL", a: ease(prog(t, takeAt, takeAt + 300)), red: false }] : []),
    { time: "13:58:42", tag: "P102_OVLD_TEST", desc: "P-102 overload test - cleared", state: "RTN", a: 1, red: false },
  ];
  return (
    <>
      {/* title bar */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1600, height: 74, background: "#2f3b46", color: "#fff", fontFamily: FONT, display: "flex", alignItems: "center", padding: "0 30px", gap: 30 }}>
        <div style={{ fontSize: 30, fontWeight: 700 }}>THREE-PUMP BATCHING STATION</div>
        <div style={{ fontSize: 22, opacity: 0.8 }}>Tank TK-101  |  Pumps P-101 / P-102 / P-103</div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 24, alignItems: "center", fontSize: 22 }}>
          <span style={{ background: "#e8eaec", color: "#14181c", padding: "4px 16px", border: "2px solid #14181c", fontWeight: 700 }}>AUTO</span>
          <span style={{ fontFamily: MONO }}>14:32:{String(8 + Math.floor(t / 1000)).padStart(2, "0")}</span>
        </div>
      </div>
      {/* alarm banner */}
      <div style={{ position: "absolute", left: 0, top: 74, width: 1600, height: 52, display: "flex", alignItems: "center", padding: "0 30px", fontFamily: FONT, fontSize: 25, fontWeight: 700, background: failed ? (flash ? "#c9362c" : acked ? "#e7b4ae" : "#8f2a22") : "#dfe2e4", color: failed ? (acked ? "#5c1a15" : "#fff") : "#2c7a38", borderBottom: "2px solid #8a9096" }}>
        {failed ? (acked ? "ACTIVE ALARM (ACKNOWLEDGED)   P-101 FAULT - LATCHED   |   P-102 RUNNING AS LEAD" : "ALARM   P-101 FAULT - LATCHED") : "NO ACTIVE ALARMS"}
      </div>
      {/* process area */}
      <svg style={{ position: "absolute", left: 0, top: 126 }} width="1100" height="640" viewBox="0 0 1100 640">
        <rect width="1100" height="640" fill="#cfd3d6" />
        {/* inlet */}
        <rect x="30" y="86" width="250" height="20" fill="#7d858c" stroke="#4b5157" strokeWidth="2" />
        <text x="30" y="70" fontFamily={FONT} fontSize="22" fill="#2b3035">RAW WATER IN</text>
        <polygon points="150,76 176,96 150,116" fill="#3a8f4a" transform="translate(40,0)" />
        <rect x="236" y="68" width="30" height="56" fill="#3f9b4e" stroke="#2b3035" strokeWidth="2.5" />
        <text x="196" y="150" fontFamily={FONT} fontSize="20" fill="#2b3035">XV-101</text>
        {/* tank */}
        <rect x="280" y="40" width="300" height="270" fill="#eef0f1" stroke="#2b3035" strokeWidth="4" />
        <rect x="284" y={44 + 262 * (1 - level / 100)} width="292" height={262 * (level / 100)} fill="#7f9db8" />
        <line x1="284" y1={44 + 262 * 0.2} x2="576" y2={44 + 262 * 0.2} stroke="#b3261e" strokeWidth="2" strokeDasharray="8 6" />
        <text x="294" y={44 + 262 * 0.2 - 6} fontFamily={FONT} fontSize="18" fill="#b3261e">LOW-LOW</text>
        <rect x="360" y="140" width="140" height="64" fill="#f4f5f6" stroke="#2b3035" strokeWidth="2.5" />
        <text x="430" y="176" textAnchor="middle" fontFamily={MONO} fontSize="34" fontWeight="700" fill="#14181c">{level.toFixed(1)}</text>
        <text x="430" y="198" textAnchor="middle" fontFamily={FONT} fontSize="18" fill="#3a4046">% LT-101</text>
        <text x="430" y="28" textAnchor="middle" fontFamily={FONT} fontSize="24" fontWeight="700" fill="#14181c">TK-101 BATCH TANK</text>
        {/* outlet + manifold */}
        <rect x="418" y="310" width="24" height="50" fill="#7d858c" stroke="#4b5157" strokeWidth="2" />
        <rect x="140" y="358" width="860" height="24" fill="#7d858c" stroke="#4b5157" strokeWidth="2" />
        {[190, 520, 850].map((x) => <rect key={x} x={x - 12} y="382" width="24" height="42" fill="#7d858c" stroke="#4b5157" strokeWidth="2" />)}
        <Pump x={190} y={470} state={failed ? "fault" : "run"} name="P-101" role={failed ? "Failed" : "Lead"} />
        <Pump x={520} y={470} state={p2on ? "run" : "stop"} name="P-102" role={p2on ? "Lead" : "Lag 1"} />
        <Pump x={850} y={470} state="stop" name="P-103" role="Lag 2" />
        {/* discharge */}
        <rect x="1000" y="358" width="90" height="24" fill="#7d858c" stroke="#4b5157" strokeWidth="2" />
        <polygon points="1040,344 1072,370 1040,396" fill="#3a3f44" />
        <text x="880" y="334" fontFamily={FONT} fontSize="22" fill="#2b3035">TO BATCH LINE</text>
        <rect x="940" y="410" width="150" height="70" fill="#f4f5f6" stroke="#2b3035" strokeWidth="2.5" />
        <text x="1015" y="452" textAnchor="middle" fontFamily={MONO} fontSize="34" fontWeight="700" fill="#14181c">{flowShow.toFixed(1)}</text>
        <text x="1015" y="474" textAnchor="middle" fontFamily={FONT} fontSize="18" fill="#3a4046">GPM FT-201</text>
      </svg>
      {/* right panel */}
      <div style={{ position: "absolute", left: 1100, top: 126, width: 500, height: 640, background: "#dde0e2", borderLeft: "2px solid #8a9096", fontFamily: FONT, padding: "22px 26px", color: "#14181c" }}>
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>BATCH</div>
        {[["Target volume", "5,000 gal"], ["Delivered", `${delivered.toLocaleString()} gal`], ["Lead pump", p2on ? "P-102" : failed ? "-" : "P-101"], ["Failover", failed ? (p2on ? "COMPLETE" : "SWITCHING") : "READY"]].map(([a, b]) => (
          <div key={a} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", fontSize: 23 }}>
            <span>{a}</span><span style={{ fontFamily: MONO, fontWeight: 700, background: "#f4f5f6", border: "2px solid #6e757b", padding: "2px 14px", minWidth: 170, textAlign: "right" }}>{b}</span>
          </div>
        ))}
        <div style={{ fontSize: 22, fontWeight: 700, margin: "26px 0 10px" }}>TEST FUNCTIONS</div>
        <div style={{ padding: "16px 0 0" }}>
          <div style={{ display: "inline-block", fontSize: 23, fontWeight: 700, padding: "16px 30px", border: "3px solid #2b3035", background: pressedAt(t, [2200]) ? "#b6bbbf" : "linear-gradient(#f2f3f4,#c4c8cb)", boxShadow: pressedAt(t, [2200]) ? "inset 2px 2px 4px #0006" : "2px 2px 0 #0004" }}>FAIL P-101 (TEST)</div>
        </div>
        <div style={{ marginTop: 40, fontSize: 21, color: "#3a4046" }}>Fail detection, lead/lag rotation and latched alarms.</div>
      </div>
      {/* alarm summary */}
      <div style={{ position: "absolute", left: 0, top: 766, width: 1600, height: 174, background: "#f2f3f4", borderTop: "2px solid #8a9096", fontFamily: FONT }}>
        <div style={{ display: "grid", gridTemplateColumns: "180px 280px 760px 160px", padding: "6px 30px", background: "#c2c6c9", fontSize: 19, fontWeight: 700, color: "#14181c" }}><span>Time</span><span>Tag</span><span>Description</span><span>State</span></div>
        {rows.slice(0, 3).map((r) => (
          <div key={r.tag} style={{ display: "grid", gridTemplateColumns: "180px 280px 760px 160px", padding: "5px 30px", fontSize: 21, opacity: r.a, background: r.red && r.state === "UNACK" ? (flash ? "#f3c9c5" : "#fbe3e0") : "transparent", color: r.red ? "#8f2a22" : "#2b3035", fontFamily: MONO, borderBottom: "1px solid #dcdfe1" }}>
            <span>{r.time}</span><span>{r.tag}</span><span>{r.desc}</span><span style={{ fontWeight: 700 }}>{r.state}</span>
          </div>
        ))}
      </div>
      {/* nav bar */}
      <div style={{ position: "absolute", left: 0, top: 940, width: 1600, height: 60, background: "#aab0b5", borderTop: "2px solid #6e757b", display: "flex", alignItems: "center", gap: 14, padding: "0 20px", fontFamily: FONT }}>
        {["Overview", "Pumps", "Alarms", "Trends", "Setup"].map((n, i) => (
          <span key={n} style={{ color: "#14181c", fontSize: 22, fontWeight: 700, padding: "6px 30px", border: "2px solid #4b5157", background: i === 0 ? "#e8eaec" : "linear-gradient(#e0e3e5,#bfc4c8)" }}>{n}</span>
        ))}
        <span style={{ marginLeft: "auto", display: "flex", gap: 14 }}>
          <span style={{ color: "#14181c", fontSize: 22, fontWeight: 700, padding: "6px 30px", border: "2px solid #4b5157", background: failed && !acked ? "linear-gradient(#ffd9d5,#e59a92)" : "linear-gradient(#e0e3e5,#bfc4c8)", transform: pressedAt(t, [5300]) ? "translate(2px,2px)" : "none" }}>Acknowledge</span>
        </span>
      </div>
      <Cursor x={cur.x} y={cur.y} down={pressedAt(t, [2200, 5300])} />
    </>
  );
}

/* ---------- public ---------- */
const DEMOS: Record<string, { total: number; bg: string; View: (p: { t: number }) => ReactNode }> = {
  "amazon-recommender": { total: AMZ_TOTAL, bg: "#f6f4ef", View: AmazonDemo },
  healthnet: { total: HN_TOTAL, bg: "#ffffff", View: HealthNetDemo },
  "plc-pump-controller": { total: PLC_TOTAL, bg: "#cfd3d6", View: PlcDemo },
};

export const hasDemo = (slug: string) => slug in DEMOS;

/** The animated screen that goes inside the laptop. */
export function DemoScreen({ slug, restartKey }: { slug: string; restartKey: number }) {
  const d = DEMOS[slug]!;
  const { ref, t } = useClock(d.total, restartKey);
  return (
    <div ref={ref} className="absolute inset-0">
      <Stage bg={d.bg}>{d.View({ t })}</Stage>
    </div>
  );
}
