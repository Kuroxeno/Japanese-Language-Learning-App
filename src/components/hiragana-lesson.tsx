"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, RotateCcw, Volume2 } from "lucide-react";
import { hiragana } from "@/data/hiragana";

const STORAGE_KEY = "nihongo-journey-demo-progress";
const choices = [
  ["a", "i", "u", "e"],
  ["i", "u", "e", "o"],
  ["u", "e", "o", "a"],
  ["e", "o", "a", "i"],
  ["o", "a", "i", "u"],
];

export default function HiraganaLesson() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);
  const current = hiragana[index];
  const correctCount = useMemo(
    () => Object.entries(answers).filter(([key, value]) => hiragana[Number(key)]?.romaji === value).length,
    [answers],
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as { completed?: string[] };
        setSaved(Boolean(data.completed?.includes("hiragana-vowels")));
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  function choose(value: string) {
    if (selected) return;
    setSelected(value);
    setAnswers((previous) => ({ ...previous, [index]: value }));
  }

  function next() {
    if (index < hiragana.length - 1) {
      setIndex((value) => value + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function finishLesson() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const data = raw ? JSON.parse(raw) as { completed?: string[]; xp?: number; streak?: number } : {};
      const completed = Array.isArray(data.completed) ? data.completed : [];
      const firstCompletion = !completed.includes("hiragana-vowels");
      const nextData = {
        completed: firstCompletion ? [...completed, "hiragana-vowels"] : completed,
        xp: (typeof data.xp === "number" ? data.xp : 0) + (firstCompletion ? 50 : 0),
        streak: Math.max(1, typeof data.streak === "number" ? data.streak : 0),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
      setSaved(true);
    } catch {
      // The lesson remains complete for this session even if browser storage is unavailable.
    }
    setFinished(true);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setFinished(false);
  }

  return (
    <main className="lesson-shell">
      <header className="lesson-topbar">
        <Link className="back-link" href="/"><ArrowLeft size={17}/> Dashboard</Link>
        <span className="brand-mini"><span className="brand-mark">日</span> Nihongo Journey</span>
        <span className="lesson-top-tag">BEGINNER · N5</span>
      </header>
      <div className="lesson-layout">
        <aside className="lesson-sidebar">
          <span className="eyebrow">YOUR FIRST LESSON</span>
          <h2>Hiragana<br/><span>ひらがな</span></h2>
          <div className="lesson-step-list">
            <div className="lesson-step active"><span>01</span><div><strong>The five vowels</strong><small> あいうえお</small></div><span className="step-state">●</span></div>
            <div className="lesson-step locked"><span>02</span><div><strong>Practice & review</strong><small>Coming next</small></div><span className="step-state">○</span></div>
          </div>
          <div className="lesson-side-note"><span>学</span><p><strong>Remember</strong><br/>Each hiragana represents a sound. Say it aloud as you learn.</p></div>
        </aside>
        <section className="lesson-main">
          {!finished ? <>
            <div className="lesson-progress-head"><span>LESSON 01 <i/> CHARACTER {index + 1} OF 5</span><span>{Math.round((index / 5) * 100)}%</span></div>
            <div className="lesson-progress-track"><span style={{ width: ((index + 1) / 5) * 100 + "%" }}/></div>
            <div className="lesson-card">
              <span className="eyebrow">MEET YOUR FIRST HIRAGANA</span>
              <div className="character-display">{current.character}</div>
              <div className="romaji-label">{current.romaji}</div>
              <p className="pronunciation">Sounds like <strong>“{current.sound}”</strong></p>
              <div className="example-word"><span>EXAMPLE WORD</span><strong>{current.example}</strong><small>{current.exampleMeaning}</small></div>
              <div className="question-divider"/>
              <h3>Which sound does this character make?</h3>
              <p className="question-hint">Choose the correct romaji reading.</p>
              <div className="answer-grid">
                {choices[index].map((choice) => {
                  const isCorrect = choice === current.romaji;
                  const isSelected = selected === choice;
                  const state = selected && isSelected ? (isCorrect ? "correct" : "incorrect") : selected && isCorrect ? "reveal-correct" : "";
                  return <button key={choice} className={"answer-option " + state} onClick={() => choose(choice)} disabled={Boolean(selected)}>{choice}{state === "correct" && <Check size={16}/>}</button>;
                })}
              </div>
              {selected && <div className={selected === current.romaji ? "answer-feedback good" : "answer-feedback bad"}>{selected === current.romaji ? "That's right! よくできました！" : "Not quite. The correct reading is “" + current.romaji + "”. Keep going!"}</div>}
              <div className="lesson-card-footer"><span>{index + 1} / 5 characters</span><button className="button button-primary" disabled={!selected} onClick={next}>{index === 4 ? "See results" : "Next character"} <ArrowRight size={16}/></button></div>
            </div>
            <p className="lesson-encouragement">No rush. Learning a little every day adds up. <span>✳</span></p>
          </> : <div className="lesson-card result-card">
            <div className="result-symbol"><Check size={27}/></div>
            <span className="eyebrow">LESSON COMPLETE</span>
            <h1>{correctCount} <span>/ 5</span></h1>
            <h2>{correctCount === 5 ? "すばらしい！ Excellent work!" : "Good effort. Keep practicing!"}</h2>
            <p>You have met the five Japanese vowel characters. Try to recognize them again without looking at the answers.</p>
            <div className="result-kana">{hiragana.map((item) => <span key={item.character}><strong>{item.character}</strong><small>{item.romaji}</small></span>)}</div>
            <div className="result-reward"><span>✦</span><div><strong>{saved ? "Lesson already completed" : "+50 XP earned"}</strong><small>{saved ? "Your progress is saved on this device." : "First lesson milestone · saved on this device"}</small></div></div>
            <button className="button button-primary result-button" onClick={finishLesson}>{saved ? "Update progress" : "Save lesson progress"} <ArrowRight size={16}/></button>
            <button className="restart-button" onClick={restart}><RotateCcw size={14}/> Practice again</button>
            <Link className="back-link result-back" href="/">Return to dashboard <ChevronLeft size={15}/></Link>
          </div>}
        </section>
      </div>
    </main>
  );
}
