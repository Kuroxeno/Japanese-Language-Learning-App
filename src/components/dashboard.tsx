"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight, BookOpen, CalendarDays, Check, ChevronRight, Flame,
  GraduationCap, Headphones, Home, Layers3, MessageCircle, Settings2,
  Sparkles, Star, Target, Trophy, Zap,
} from "lucide-react";

const STORAGE_KEY = "nihongo-journey-demo-progress";

type Progress = { completed: string[]; xp: number; streak: number };

const initialProgress: Progress = { completed: [], xp: 0, streak: 0 };

const navItems = [
  { label: "Overview", href: "/", icon: Home, active: true },
  { label: "Learn", href: "/learn/hiragana", icon: BookOpen },
  { label: "Practice", href: "/practice", icon: Layers3 },
];

export default function Dashboard() {
  const [progress, setProgress] = useState<Progress>(initialProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Progress;
        if (Array.isArray(parsed.completed) && typeof parsed.xp === "number") {
          setProgress({ completed: parsed.completed, xp: parsed.xp, streak: parsed.streak || 0 });
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  const lessonDone = progress.completed.includes("hiragana-vowels");
  const percent = lessonDone ? 20 : 0;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <span className="brand-mark">日</span>
          <span><strong>Nihongo</strong><small>JOURNEY</small></span>
        </Link>
        <div className="sidebar-label">MENU</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map(({ label, href, icon: Icon, active }) => (
            <Link key={label} href={href} className={active ? "nav-link active" : "nav-link"}>
              <Icon size={18} strokeWidth={1.8}/><span>{label}</span>{active && <span className="nav-dot"/>}
            </Link>
          ))}
          <span className="nav-link disabled-link"><Headphones size={18}/><span>Listening</span><small>SOON</small></span>
          <span className="nav-link disabled-link"><MessageCircle size={18}/><span>AI tutor</span><small>SOON</small></span>
        </nav>
        <div className="sidebar-bottom">
          <div className="rank-mini">
            <div className="rank-mini-icon">学</div>
            <div><small>CURRENT RANK</small><strong>小学生 · Grade 1</strong></div>
          </div>
          <span className="nav-link disabled-link"><Settings2 size={18}/><span>Settings</span></span>
          <div className="sidebar-foot">Made for curious minds <span>✳</span></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>Overview</strong></div>
          <div className="topbar-right"><span className="level-pill"><span/> BEGINNER · N5 PATH</span><div className="avatar">学</div></div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">MONDAY MOTIVATION <span>✳</span></div>
              <h1>Your Japanese journey<br/><span>starts with one word.</span></h1>
              <p className="welcome-copy">A little practice today brings you closer to understanding more tomorrow.</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="sun-disc"/>
              <span className="art-kanji">日本語</span>
              <span className="art-caption">YOUR NEXT CHAPTER</span>
              <span className="art-leaf leaf-one">✳</span><span className="art-leaf leaf-two">✳</span>
            </div>
          </section>

          <section className="stats-grid" aria-label="Learning statistics">
            <Stat icon={<Zap size={18}/>} label="TOTAL XP" value={ready ? progress.xp.toString() : "—"} helper="Keep learning to earn more" tone="violet"/>
            <Stat icon={<Flame size={18}/>} label="DAY STREAK" value={ready ? progress.streak.toString() : "—"} helper="Your consistency tracker" tone="coral"/>
            <Stat icon={<Target size={18}/>} label="LESSONS DONE" value={ready ? progress.completed.length.toString() : "—"} helper="Every lesson counts" tone="green"/>
            <Stat icon={<Trophy size={18}/>} label="JLPT PATH" value="N5" helper="Beginner foundations" tone="gold"/>
          </section>

          <div className="content-columns">
            <section className="primary-column">
              <div className="section-heading"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Your learning path</h2></div><span className="progress-label">{percent}% complete</span></div>
              <article className="continue-card">
                <div className="continue-top"><span className="lesson-chip">LESSON 01 · HIRAGANA</span><span className="time-chip">◷ 8 MIN</span></div>
                <div className="continue-body">
                  <div><h3>Meet the five vowels</h3><p>あ · い · う · え · お</p><span className="lesson-description">Your first step into reading Japanese. Learn the sounds and recognize each character.</span></div>
                  <div className="kana-preview" aria-label="Hiragana vowels"><span>あ</span><span>い</span><span>う</span><span>え</span><span>お</span></div>
                </div>
                <div className="continue-bottom"><div className="progress-track"><span style={{width: percent + "%"}}/></div><Link className="button button-primary" href="/learn/hiragana">{lessonDone ? "Review lesson" : "Start learning"} <ArrowRight size={16}/></Link></div>
                {lessonDone && <div className="completed-ribbon"><Check size={13}/> COMPLETED</div>}
              </article>

              <div className="section-heading modules-heading"><div><span className="eyebrow">BUILD YOUR FOUNDATION</span><h2>Explore learning modules</h2></div><span className="subtle-link">Your N5 journey</span></div>
              <div className="module-grid">
                <Module icon="あ" title="Hiragana" subtitle="Japanese alphabet" status="START HERE" href="/learn/hiragana" tone="lavender"/>
                <Module icon="ア" title="Katakana" subtitle="Words from abroad" status="UP NEXT" href="/learn/hiragana" tone="peach"/>
                <Module icon="漢" title="Kanji" subtitle="Meaning & readings" status="COMING SOON" href="/learn/hiragana" tone="mint"/>
                <Module icon="文" title="Grammar" subtitle="Build sentences" status="COMING SOON" href="/learn/hiragana" tone="blue"/>
              </div>
            </section>

            <aside className="right-column">
              <section className="rank-card">
                <div className="rank-card-top"><span className="eyebrow">YOUR ACADEMIC RANK</span><GraduationCap size={19}/></div>
                <div className="rank-emblem">小</div>
                <h3>小学生</h3><p className="rank-translation">Shōgakusei · Elementary</p>
                <div className="rank-grade"><span>GRADE 1</span><span>FIRST STEPS</span></div>
                <div className="rank-progress"><div><span>Progress to Grade 2</span><strong>{lessonDone ? "1 / 5" : "0 / 5"}</strong></div><div className="rank-track"><span style={{width: lessonDone ? "20%" : "0%"}}/></div></div>
                <p className="rank-footnote">Ranks are learning milestones inspired by Japanese school stages—not equivalents to native academic ability.</p>
              </section>

              <section className="goal-card">
                <div className="goal-title"><div className="goal-icon"><CalendarDays size={17}/></div><div><strong>Daily study goal</strong><small>Build a gentle routine</small></div></div>
                <div className="goal-number">0 <span>/ 10 min</span></div>
                <div className="goal-track"><span/></div>
                <p>Start a lesson to begin today's focus session.</p>
              </section>

              <section className="tip-card"><div className="tip-icon"><Sparkles size={17}/></div><div><span className="eyebrow">A LITTLE LANGUAGE TIP</span><p>Japanese has three writing systems. Hiragana is a great place to begin!</p><span className="tip-jp">ひらがなから はじめよう。</span></div></section>
            </aside>
          </div>
          <footer className="dashboard-footer"><span>日本語 Journey</span><span>Learn at your own pace. 一歩ずつ · One step at a time.</span></footer>
        </div>
      </main>
    </div>
  );
}

function Stat({ icon, label, value, helper, tone }: { icon: React.ReactNode; label: string; value: string; helper: string; tone: string }) {
  return <article className="stat-card"><div className={"stat-icon " + tone}>{icon}</div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><span className="stat-helper">{helper}</span></article>;
}

function Module({ icon, title, subtitle, status, href, tone }: { icon: string; title: string; subtitle: string; status: string; href: string; tone: string }) {
  return <Link href={href} className="module-card"><div className={"module-icon " + tone}>{icon}</div><div className="module-copy"><strong>{title}</strong><span>{subtitle}</span></div><span className="module-status">{status}</span></Link>;
}
