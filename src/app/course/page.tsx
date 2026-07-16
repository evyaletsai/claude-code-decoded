import type { Metadata } from "next";
import {
  COURSE_STATS,
  COURSE_URL,
  FORMAT_ITEMS,
  LECTURERS,
  SYLLABUS,
  TESTIMONIALS,
} from "@/lib/course";

export const metadata: Metadata = {
  title: "Claude Code Course — Claude Code Decoded",
  description:
    "The Let's AI course on Claude Code and the Anthropic ecosystem — 6 live Zoom sessions, recorded lessons, and hands-on practice.",
};

export default function CoursePage() {
  return (
    <>
      <section className="course-hero">
        <div className="course-hero-inner">
          <p className="course-hero-eyebrow">// let&apos;s ai — claude code course</p>
          <h1 className="course-hero-title">
            From excited about AI
            <br />
            to <span className="course-hero-accent">shipping</span> with Claude Code
          </h1>
          <p className="course-hero-sub">
            A course for anyone who wants to work with Claude and the Anthropic
            ecosystem professionally — no technical background, experience, or
            familiarity with code required.
          </p>
          <div className="course-hero-actions">
            <a
              href={COURSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="course-cta"
            >
              Enroll now →
            </a>
            <a href="#syllabus" className="course-cta-ghost">
              See the syllabus
            </a>
          </div>
          <div className="course-stats">
            {COURSE_STATS.map((s) => (
              <div key={s.l} className="course-stat">
                <span className="course-stat-n">{s.n}</span>
                <span className="course-stat-l">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="course-section">
        <header className="course-section-head">
          <p className="course-section-title">// format</p>
          <h2 className="course-section-h">What you get</h2>
        </header>
        <div className="format-list">
          {FORMAT_ITEMS.map((item, i) => (
            <div key={item.title} className="format-item">
              <span className="format-n">{String(i + 1).padStart(2, "0")}</span>
              <p className="format-title">{item.title}</p>
              <p className="format-body">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section" id="syllabus">
        <header className="course-section-head">
          <p className="course-section-title">// curriculum</p>
          <h2 className="course-section-h">Nine modules, start to finish</h2>
        </header>
        <div className="syllabus">
          {SYLLABUS.map((m) => (
            <article key={m.n} className="syllabus-module">
              <div className="syllabus-head">
                <span className="syllabus-n">{m.n}</span>
                <h3 className="syllabus-title">{m.title}</h3>
              </div>
              <ul className="syllabus-items">
                {m.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="course-section">
        <header className="course-section-head">
          <p className="course-section-title">// instructors</p>
          <h2 className="course-section-h">Who&apos;s teaching</h2>
        </header>
        <div className="lecturers">
          {LECTURERS.map((l) => (
            <article key={l.name} className="lecturer-card">
              <span className="lecturer-avatar">{l.initials}</span>
              <p className="lecturer-name">{l.name}</p>
              <p className="lecturer-role">{l.role}</p>
              <p className="lecturer-bio">{l.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="course-section">
        <header className="course-section-head">
          <p className="course-section-title">// graduates</p>
          <h2 className="course-section-h">What people say</h2>
        </header>
        <div className="testimonials">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="testimonial-card">
              <blockquote className="testimonial-text">{t.text}</blockquote>
              <figcaption className="testimonial-name">{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="course-closing">
        <div className="course-closing-card">
          <p className="course-closing-eyebrow">// ready?</p>
          <p className="course-closing-title">
            Make Claude Code part of your daily work.
          </p>
          <a
            href={COURSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="course-cta"
          >
            Enroll now →
          </a>
        </div>
      </section>
    </>
  );
}
