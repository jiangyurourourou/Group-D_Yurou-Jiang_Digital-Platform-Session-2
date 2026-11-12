import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Bow } from "./Bow";
import type { Game } from "@/data/sessions";
import { matchCorrect, orderScore, shuffledIndices } from "@/lib/game-scoring";

function Celebration() {
  return <p className="float py-3 text-center font-display text-2xl">✦ Perfect score ✦</p>;
}

export function MatchingGame({ game }: { game: Game }) {
  const pairs = game.pairs ?? [];
  const [jobs, setJobs] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [feedback, setFeedback] = useState("");
  useEffect(() => setJobs(shuffledIndices(pairs.length)), [pairs.length]);
  const attempted = Object.keys(answers).length;
  const score = Object.entries(answers).filter(([role, job]) => matchCorrect(Number(role), job)).length;
  const done = attempted === pairs.length;
  function match(job: number, role = selected) {
    if (role === null || answers[role] !== undefined) return;
    const pair = pairs[role];
    if (!pair) return;
    setAnswers((previous) => ({ ...previous, [role]: job }));
    setFeedback(`${matchCorrect(role, job) ? "Correct!" : `Not quite — ${pair.role} is the right role for: ${pair.job}.`} ${matchCorrect(role, job) ? `${pair.role}: ${pair.job}.` : "Each skill has its own job in the handoff."}`);
    setSelected(null);
  }
  function restart() {
    setAnswers({}); setSelected(null); setFeedback(""); setJobs(shuffledIndices(pairs.length));
  }
  return <section className="card relative" aria-label={game.title}>
    <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-display text-xl"><Bow /> {game.title}</h3><span className="pill">Score: {score} / {pairs.length}</span></div>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <div><h4 className="mb-2 font-display">Roles</h4><div className="grid gap-2">{pairs.map((pair, role) => <Button key={pair.role} variant="ghost" draggable={answers[role] === undefined} onDragStart={(event) => { setSelected(role); event.dataTransfer.setData("text/plain", String(role)); }} aria-pressed={selected === role} disabled={answers[role] !== undefined} onClick={() => setSelected(role)} className={`option h-auto min-h-12 justify-start whitespace-normal ${selected === role ? "border-primary bg-primary text-primary-foreground" : ""} ${answers[role] !== undefined ? matchCorrect(role, answers[role]) ? "option-right" : "option-wrong" : ""}`}>{pair.role}</Button>)}</div></div>
      <div><h4 className="mb-2 font-display">Jobs</h4><div className="grid gap-2">{jobs.map((job) => <Button key={job} variant="ghost" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); const role = Number(event.dataTransfer.getData("text/plain")); if (Number.isInteger(role) && pairs[role]) match(job, role); }} onClick={() => match(job)} aria-disabled={selected === null || done} disabled={done} className="option h-auto min-h-12 justify-start whitespace-normal">{pairs[job]?.job}</Button>)}</div></div>
    </div>
    {feedback && <p role="status" className="mt-4 rounded-3xl border bg-muted p-4 text-sm">{feedback}</p>}
    {done && (score === pairs.length ? <Celebration /> : <p className="mt-4">Nice try! You got {score} out of {pairs.length}.</p>)}
    <Button variant="ghost" onClick={restart} className="btn-ghost mt-5 h-auto">Play again</Button>
  </section>;
}

export function OrderingGame({ game }: { game: Game }) {
  const steps = game.steps ?? [];
  const [order, setOrder] = useState(() => steps.map((_, i) => i));
  const [checked, setChecked] = useState(false);
  useEffect(() => setOrder(shuffledIndices(steps.length)), [steps.length]);
  const score = checked ? orderScore(order) : 0;
  function move(from: number, to: number) {
    if (checked || to < 0 || to >= order.length) return;
    setOrder((previous) => { const next = [...previous]; const [value] = next.splice(from, 1); if (value !== undefined) next.splice(to, 0, value); return next; });
  }
  return <section className="card" aria-label={game.title}>
    <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-display text-xl"><Bow /> {game.title}</h3><span className="pill">Score: {score} / {steps.length}</span></div>
    <ol className="mt-5 space-y-2">{order.map((step, position) => <li key={step} draggable={!checked} onDragStart={(event) => event.dataTransfer.setData("text/plain", String(position))} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); const from = Number(event.dataTransfer.getData("text/plain")); if (Number.isInteger(from) && from >= 0 && from < order.length) move(from, position); }} className={`option flex items-center gap-3 ${checked ? step === position ? "option-right" : "option-wrong" : ""}`}>
      <span className="text-muted-foreground">{position + 1}.</span><span className="min-w-0 flex-1 text-sm">{steps[step]}</span><div className="flex shrink-0 flex-col"><Button variant="ghost" size="icon" title="Move up" aria-label={`Move ${steps[step]} up`} disabled={checked || position === 0} onClick={() => move(position, position - 1)}><ArrowUp /></Button><Button variant="ghost" size="icon" title="Move down" aria-label={`Move ${steps[step]} down`} disabled={checked || position === order.length - 1} onClick={() => move(position, position + 1)}><ArrowDown /></Button></div>
    </li>)}</ol>
    {checked && <div role="status" className="mt-4 rounded-3xl border bg-muted p-4"><p className="font-display">{score === steps.length ? "Correct!" : "Not quite — the right order is:"}</p>{score !== steps.length && <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">{steps.map((step) => <li key={step}>{step}</li>)}</ol>}<p className="mt-2 text-sm">{game.explanation}</p></div>}
    {checked && score === steps.length && <Celebration />}
    <div className="mt-5 flex flex-wrap gap-2"><Button disabled={checked} onClick={() => setChecked(true)} className="btn-accent h-auto shadow-none">Check order</Button><Button variant="ghost" className="btn-ghost h-auto" onClick={() => { setChecked(false); setOrder(shuffledIndices(steps.length)); }}>Play again</Button></div>
  </section>;
}