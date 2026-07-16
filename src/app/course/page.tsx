import type { Metadata } from "next";
import {
  COURSE_URL,
  FORMAT_ITEMS,
  LECTURERS,
  SYLLABUS,
  TESTIMONIALS,
} from "@/lib/course";

export const metadata: Metadata = {
  title: "קורס Claude Code — Claude Code Decoded",
  description:
    "קורס Claude Code וסביבת Anthropic של Let's AI — 6 מפגשי לייב זום, שיעורים מוקלטים ותרגול מעשי.",
};

export default function CoursePage() {
  return (
    <>
      <section className="course-hero">
        <p className="course-hero-eyebrow">// let&apos;s ai — קורס Claude Code</p>
        <h1 className="course-hero-title">
          מהתלהבות מ-AI
          <br />
          לעבודה בפועל עם Claude Code
        </h1>
        <p className="course-hero-sub">
          הקורס מתאים לכל מי שרוצה ללמוד לעבוד עם Claude וסביבת Anthropic בצורה
          מקצועית — גם ללא רקע טכני, ניסיון או היכרות עם קוד.
        </p>
        <a
          href={COURSE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="course-cta"
        >
          לפרטים והרשמה לקורס →
        </a>
      </section>

      <section className="course-section">
        <p className="course-section-title">// פורמט הקורס</p>
        <div className="format-list">
          {FORMAT_ITEMS.map((item) => (
            <div key={item} className="format-item">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="course-section">
        <p className="course-section-title">// מה לומדים — תוכן הקורס</p>
        <div className="syllabus">
          {SYLLABUS.map((m) => (
            <div key={m.n} className="syllabus-module">
              <div className="syllabus-head">
                <span className="syllabus-n">{m.n}</span>
                <span className="syllabus-title">{m.title}</span>
              </div>
              <ul className="syllabus-items">
                {m.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section">
        <p className="course-section-title">// נבחרת המרצים</p>
        <div className="lecturers">
          {LECTURERS.map((l) => (
            <div key={l.name} className="lecturer-card">
              <p className="lecturer-name">{l.name}</p>
              <p className="lecturer-role">{l.role}</p>
              <p className="lecturer-bio">{l.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section">
        <p className="course-section-title">// מה אומרים הבוגרים</p>
        <div className="testimonials">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="testimonial-card">
              <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
              <p className="testimonial-name">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="course-closing">
        <p className="course-closing-title">מוכנים להפוך את Claude Code לכלי עבודה יומיומי?</p>
        <a
          href={COURSE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="course-cta"
        >
          לפרטים והרשמה לקורס →
        </a>
      </section>
    </>
  );
}
