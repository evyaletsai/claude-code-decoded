"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CAT_COLORS, TERMS, type TermCategory } from "@/lib/terms";

const PHRASES = [
  "The definitive glossary for the agentic era.",
  "20 concepts every Claude Code user must know.",
  "Stop nodding along. Start understanding.",
  "From /init to subagents — decoded.",
];

const FILTERS: { key: TermCategory | "all"; label: string; color: string }[] = [
  { key: "all", label: "ALL", color: "#ede9f8" },
  { key: "core", label: "CORE", color: CAT_COLORS.core },
  { key: "tools", label: "TOOLS", color: CAT_COLORS.tools },
  { key: "memory", label: "MEMORY", color: CAT_COLORS.memory },
  { key: "commands", label: "COMMANDS", color: CAT_COLORS.commands },
  { key: "arch", label: "ARCHITECTURE", color: CAT_COLORS.arch },
];

function useTypewriter() {
  const [text, setText] = useState("");

  useEffect(() => {
    let pi = 0;
    let ci = 0;
    let deleting = false;
    let hold = 0;
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const phrase = PHRASES[pi];
      if (!deleting) {
        ci++;
        setText(phrase.slice(0, ci));
        if (ci === phrase.length) {
          deleting = true;
          hold = 55;
        }
        timer = setTimeout(tick, 52);
      } else {
        if (--hold > 0) {
          timer = setTimeout(tick, 28);
          return;
        }
        ci--;
        setText(phrase.slice(0, ci));
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % PHRASES.length;
        }
        timer = setTimeout(tick, 26);
      }
    }
    tick();
    return () => clearTimeout(timer);
  }, []);

  return text;
}

function Ticker() {
  const items = TERMS.map((t) => `◆ ${t.term}`).join("   ");
  return (
    <div className="ticker">
      <div className="ticker-track">
        <span>{items}</span>
        <span>{items}</span>
      </div>
    </div>
  );
}

function Card({ t, dimmed }: { t: (typeof TERMS)[number]; dimmed: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setRevealed(true);
            io.unobserve(el);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `translateY(-6px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
  }
  function handleMouseLeave() {
    const el = ref.current;
    if (el) el.style.transform = "";
  }

  return (
    <div
      ref={ref}
      className={`card${revealed ? " reveal" : ""}${dimmed ? " dim" : ""}`}
      data-cat={t.cat}
      style={{ ["--cc" as string]: CAT_COLORS[t.cat] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="card-glow"></div>
      <span className="card-cat">{t.label}</span>
      <p className="card-term">{t.term}</p>
      <p className="card-def" dangerouslySetInnerHTML={{ __html: t.def }} />
      <span className="card-num">{t.n}</span>
    </div>
  );
}

export default function Glossary() {
  const typed = useTypewriter();
  const [filter, setFilter] = useState<TermCategory | "all">("all");

  return (
    <>
      <Ticker />

      <section className="hero">
        <p className="hero-eyebrow">// claude.ai/code — the agentic era field manual</p>
        <h1 className="hero-title">
          <span className="t1">CLAUDE</span>
          <span className="t2">CODE</span>
        </h1>
        <p className="hero-sub">
          <span>{typed}</span>
          <span className="cursor"></span>
        </p>
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-n">20</div>
            <div className="stat-l">Concepts</div>
          </div>
          <div className="stat">
            <div className="stat-n">5</div>
            <div className="stat-l">Categories</div>
          </div>
          <div className="stat">
            <div className="stat-n">∞</div>
            <div className="stat-l">Possibilities</div>
          </div>
        </div>
        <Link href="/course" className="hero-cta">
          Explore the course →
        </Link>
        <div className="scroll-hint">
          <span>scroll to explore</span>
          <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
            <path
              d="M7 1v16M1 12l6 8 6-8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`fpill${filter === f.key ? " on" : ""}`}
            style={{ ["--pc" as string]: f.color }}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <main className="glossary">
        <p className="section-eyebrow">// 20 concepts you need to know</p>
        <div className="cards">
          {TERMS.map((t) => (
            <Card key={t.n} t={t} dimmed={filter !== "all" && filter !== t.cat} />
          ))}
        </div>
      </main>
    </>
  );
}
