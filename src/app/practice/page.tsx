import Link from "next/link";
import { ArrowLeft, BookOpen, Brain, Clock3, Sparkles } from "lucide-react";

export const metadata = { title: "Practice | Nihongo Journey" };

export default function PracticePage() {
  return (
    <main className="lesson-shell">
      <header className="lesson-topbar">
        <Link className="back-link" href="/"><ArrowLeft size={17} /> Dashboard</Link>
        <span className="brand-mini"><span className="brand-mark">日</span> Nihongo Journey</span>
      </header>
      <section className="lesson-intro">
        <span className="eyebrow">YOUR STUDY SPACE</span>
        <h1>Small steps, <span>strong memory.</span></h1>
        <p>Build a steady habit with short, focused practice sessions.</p>
      </section>
      <div className="practice-grid">
        <article className="practice-card">
          <div className="practice-icon lilac"><Brain size={22}/></div>
          <h2>Flashcard review</h2>
          <p>Review the characters and words you have learned. Spaced repetition will be added as your learning history grows.</p>
          <span className="muted-tag">Starter set · 5 cards</span>
          <Link className="button button-primary practice-action" href="/learn/hiragana">Start reviewing <span>→</span></Link>
        </article>
        <article className="practice-card">
          <div className="practice-icon mint"><BookOpen size={22}/></div>
          <h2>Guided lessons</h2>
          <p>Continue through the beginner path with clear explanations and quick knowledge checks.</p>
          <span className="muted-tag">Beginner · N5 foundations</span>
          <Link className="button button-secondary practice-action" href="/learn/hiragana">Open lessons <span>→</span></Link>
        </article>
        <article className="practice-card">
          <div className="practice-icon peach"><Clock3 size={22}/></div>
          <h2>Daily focus</h2>
          <p>A ten-minute session is a great place to begin. Consistency matters more than long study sessions.</p>
          <span className="muted-tag">10 minutes recommended</span>
          <Link className="button button-secondary practice-action" href="/">View your plan <span>→</span></Link>
        </article>
      </div>
      <div className="note-banner"><Sparkles size={18}/><p><strong>Coming next:</strong> Personal review scheduling, listening drills, and a wider N5 question bank.</p></div>
    </main>
  );
}
