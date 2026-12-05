"use client";
import { NavigationFeedback, PendingLink } from "@/components/PendingLink";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AppBar } from "@/components/AppBar";
import { CloseIcon } from "@/components/CloseIcon";
import { Device } from "@/components/Device";
import { Explanation } from "@/components/Explanation";
import { Icon } from "@/components/Icon";
import { HighlightedQuestion } from "@/components/HighlightedText";
import { submitAttempt } from "./actions";
import { questionDisplayText } from "@/lib/question-text";

const formatElapsed = (ms: number) => {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600), m = Math.floor(total / 60) % 60, s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
};
// Counts time only while the page is visible, and saves it so it survives reloads.
function useActiveTime(attemptId: string, initialMs: number) {
  const [elapsed, setElapsed] = useState(initialMs);
  const banked = useRef(initialMs);
  const visibleSince = useRef<number | null>(null);
  const current = () => banked.current + (visibleSince.current === null ? 0 : Date.now() - visibleSince.current);
  // Saves run one at a time, so a save started before a reset can't land after it and restore the old time.
  const queue = useRef<Promise<void>>(Promise.resolve());
  const send = (reset: boolean) => queue.current = queue.current.then(async () => {
    try { await fetch("/api/practice/time", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ attemptId, activeMs: reset ? 0 : current(), reset }) }); } catch {}
  });
  const save = useRef(() => send(false)).current;
  const reset = () => {
    banked.current = 0;
    if (visibleSince.current !== null) visibleSince.current = Date.now();
    setElapsed(0);
    return send(true);
  };
  useEffect(() => {
    const pause = () => { if (visibleSince.current !== null) { banked.current = current(); visibleSince.current = null; setElapsed(banked.current); } };
    const resume = () => { if (visibleSince.current === null) visibleSince.current = Date.now(); };
    const onVisibility = () => { if (document.visibilityState === "visible") resume(); else { pause(); void save(); } };
    if (document.visibilityState === "visible") resume();
    const tick = window.setInterval(() => setElapsed(current()), 1000);
    const autosave = window.setInterval(() => { if (visibleSince.current !== null) void save(); }, 15000);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onVisibility);
    return () => { window.clearInterval(tick); window.clearInterval(autosave); document.removeEventListener("visibilitychange", onVisibility); window.removeEventListener("pagehide", onVisibility); pause(); void save(); };
  }, []);
  return { elapsed, save, reset };
}

type Question = { id: string; number: number; topic: string; type: "MCQ" | "FILL"; contentText: string; images: string[]; options: { position: number; text: string | null; image: string | null }[] };
export function Practice({ attemptId, title, activeMs, questions, initialAnswers }: { attemptId: string; title: string; activeMs: number; questions: Question[]; initialAnswers: Record<string, string> }) {
  const [answers, setAnswers] = useState(initialAnswers);
  const [highlights, setHighlights] = useState<Record<string, string[]>>({});
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<"saved" | "saving" | "error">("saved");
  const [confirm, setConfirm] = useState(false);
  const [hints, setHints] = useState<boolean | null>(null);
  const router = useRouter();
  const timer = useActiveTime(attemptId, activeMs);
  const [busy, setBusy] = useState(false);
  const [openingReview, startNavigation] = useTransition();
  const [leaving, setLeaving] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const pending = useRef(new Map<string, string>());
  const running = useRef(false);
  const failed = useRef(false);
  const flush = async () => {
    if (running.current) return;
    running.current = true;
    failed.current = false;
    setStatus("saving");
    while (pending.current.size) {
      const [id, value] = pending.current.entries().next().value!;
      pending.current.delete(id);
      try {
        const response = await fetch("/api/practice/answer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ attemptId, questionId: id, rawAnswer: value }) });
        if (!response.ok || response.redirected) throw new Error("Unable to save answer");
      }
      catch { if (!pending.current.has(id)) pending.current.set(id, value); failed.current = true; break; }
    }
    running.current = false;
    setStatus(failed.current ? "error" : "saved");
  };
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => { if (running.current || pending.current.size) { event.preventDefault(); event.returnValue = ""; } };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  useEffect(() => {
    if (!leaving) return;
    const clear = () => setLeaving(false);
    // Direct visits may have no browser history entry to return to.
    const timeout = window.setTimeout(clear, 4000);
    window.addEventListener("pageshow", clear);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("pageshow", clear);
    };
  }, [leaving]);
  const exit = () => {
    if ((running.current || pending.current.size) && !window.confirm("Câu trả lời chưa được lưu hết. Con có muốn rời trang?")) return;
    setLeaving(true);
    router.back();
  };
  const answer = (id: string, value: string) => { setAnswers(previous => ({ ...previous, [id]: value })); pending.current.set(id, value); void flush(); };
  const submit = async () => {
    if (running.current || pending.current.size) return;
    setBusy(true);
    try {
      await timer.save();
      await submitAttempt(attemptId);
      startNavigation(() => router.push(`/review?attempt=${encodeURIComponent(attemptId)}`));
    } catch {
      setStatus("error");
    } finally {
      setBusy(false);
    }
  };
  const sections = questions.reduce<{ topic: string; questions: Question[] }[]>((groups, question) => {
    const last = groups[groups.length - 1];
    if (last?.topic === question.topic) last.questions.push(question);
    else groups.push({ topic: question.topic, questions: [question] });
    return groups;
  }, []);
  const section = sections[index];
  const goToSection = (next: number) => {
    setIndex(next);
    bodyRef.current?.scrollTo({ top: 0 });
  };
  if (!section) return <Device><div className="body"><p>Đề này chưa có câu hỏi.</p><PendingLink href="/exams">Về danh sách đề</PendingLink></div></Device>;
  const unanswered = questions.filter(item => !(answers[item.id] ?? "").trim()).length;
  return <Device><AppBar><div className="title title-sm">{title}</div><span className="spacer" /><span aria-live="polite" className="savedot">{status === "saved" ? "Đã lưu" : status === "saving" ? "Đang lưu…" : "Chưa lưu"}</span><button type="button" className="btn btn-ghost close-btn navigation-control" aria-label="Thoát" disabled={leaving} onClick={exit}><CloseIcon /><NavigationFeedback pending={leaving} label="Đang rời bài làm…" /></button></AppBar>
    <div className="timer-dock"><div className="exam-timer"><span role="timer" aria-label={`Thời gian làm bài ${formatElapsed(timer.elapsed)}`}>{formatElapsed(timer.elapsed)}</span><button type="button" className="timer-reset" aria-label="Đặt lại thời gian" title="Đặt lại thời gian" onClick={() => { if (window.confirm("Đặt lại thời gian làm bài về 0?")) void timer.reset(); }}><Icon name="reset" small /></button></div></div>
    <div className="body" ref={bodyRef}><div className="q-progress has-timer"><div className="track"><i style={{ width: `${(index + 1) / sections.length * 100}%` }} /></div><span className="count">Phần {index + 1} / {sections.length}</span></div>
      <nav className="grade-filters" aria-label="Các phần của đề thi">{sections.map((item, i) => <button type="button" key={i} className={`chip ${i === index ? "on" : ""}`} aria-current={i === index ? "step" : undefined} onClick={() => goToSection(i)}>{item.topic}</button>)}</nav>
      <section className="practice-section" aria-labelledby="practice-section-title"><h1 className="practice-section-title" id="practice-section-title">Phần {index + 1} · {section.topic}</h1><p className="practice-note">Làm lần lượt các câu trong phần này. Cuộn xuống để xem thêm nhé.</p>
      {section.questions.map(q => <div className="card q-card" key={q.id}><div className="q-heading"><div className="q-num">CÂU {q.number} · {q.type === "MCQ" ? "TRẮC NGHIỆM" : "TỰ LUẬN"}</div>{hints && <Explanation attemptId={attemptId} questionId={q.id} number={q.number} hint questionText={questionDisplayText(q)} onHighlights={phrases => setHighlights(previous => ({ ...previous, [q.id]: phrases }))} />}</div><div className="q-text question-text"><HighlightedQuestion text={questionDisplayText(q)} phrases={highlights[q.id] || []} /></div>{q.images.map((src, i) => <div className="figure" key={src}><img src={src} alt={`Hình minh họa ${i + 1} cho câu ${q.number}`} /></div>)}
      {q.type === "MCQ" ? <div className="opts" role="radiogroup" aria-label={`Đáp án câu ${q.number}`}>{q.options.map(o => { const letter = String.fromCharCode(64 + o.position); return <button key={o.position} type="button" role="radio" aria-checked={answers[q.id] === letter} className={`opt ${answers[q.id] === letter ? "sel" : ""}`} onClick={() => answer(q.id, letter)}><span className="key">{letter}</span>{o.text}{o.image && <img className="option-image" src={o.image} alt={`Hình đáp án ${letter}`} />}</button>; })}</div> : <input className="free-input" aria-label={`Đáp án câu ${q.number}`} value={answers[q.id] ?? ""} onChange={e => answer(q.id, e.target.value)} placeholder="Nhập câu trả lời" />}{hints && <div id={`hint-panel-${q.id}`} />}</div>)}</section>
      {status === "error" && <p role="alert">Chưa lưu được câu trả lời. <button className="link-like" onClick={() => void flush()}>Thử lưu lại</button></p>}
    <div className="q-nav">{index > 0 && <button className="btn btn-soft q-back" onClick={() => goToSection(index - 1)}>Phần trước</button>}{index < sections.length - 1 ? <button className="btn btn-primary q-next" onClick={() => goToSection(index + 1)}>Phần tiếp theo</button> : <button className="btn btn-primary q-next" onClick={() => setConfirm(true)}>Nộp bài</button>}</div></div>
    {hints === null && <div className="scrim" role="dialog" aria-modal="true" aria-labelledby="hints-title"><div className="modal"><h2 id="hints-title">Cho phép gợi ý khi làm bài?</h2><p>Nếu cho phép, con có thể xem giải thích đề ở mỗi câu hỏi.</p><button type="button" className="btn btn-soft" onClick={() => setHints(false)}>Không</button><button type="button" className="btn btn-primary" onClick={() => setHints(true)}>Có</button></div></div>}
    {confirm && <div className="scrim" role="dialog" aria-modal="true" aria-labelledby="submit-title"><div className="modal"><h2 id="submit-title">Con đã sẵn sàng nộp bài chưa?</h2><div className="stats"><div className="stat done"><b>{questions.length - unanswered}</b><span>câu đã trả lời</span></div><div className="stat open"><b>{unanswered}</b><span>câu còn trống</span></div></div><p>Sau khi nộp, con sẽ không thể sửa câu trả lời.</p><button className="btn btn-soft" onClick={() => setConfirm(false)}>Xem lại bài làm</button><button className="btn btn-primary" disabled={status !== "saved" || busy || openingReview} onClick={() => void submit()}><span aria-live="polite">{openingReview ? "Đang mở bài xem lại…" : busy ? "Đang nộp…" : "Nộp bài"}</span></button>{status === "error" && <button className="link-like" onClick={() => void flush()}>Thử lưu lại</button>}</div></div>}
  </Device>;
}

