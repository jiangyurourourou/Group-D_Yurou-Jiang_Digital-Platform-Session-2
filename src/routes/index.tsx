import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { sessions } from "@/data/sessions";
import { Bow } from "@/components/Bow";
import { QuizGame } from "@/components/QuizGame";
import { MatchingGame, OrderingGame } from "@/components/WorkflowGames";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guest Speaker Game Hub" },
      { name: "description", content: "Mini games recapping what I learned from each guest speaker session this semester." },
      { property: "og:title", content: "Guest Speaker Game Hub" },
      { property: "og:description", content: "Play a short quiz for every guest speaker session this semester." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [tab, setTab] = useState("home");
  const session = sessions.find((s) => s.id === tab);

  return (
    <div className="min-h-screen">
      <header className="mx-auto max-w-3xl px-4 pt-14 pb-8 text-center">
        <Bow className="float mb-3 h-8 w-12" />
        <h1 className="font-display text-4xl sm:text-5xl">
          Guest Speaker <span className="text-muted-foreground">Game Hub</span>
        </h1>
        <hr className="ribbon-line mx-auto mt-6 w-40" />
        <p className="mt-4 text-muted-foreground">What I learned?</p>
      </header>

      <nav className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 py-3">
          <button onClick={() => setTab("home")} className={tab === "home" ? "tab tab-active" : "tab"}>Home</button>
          {sessions.map((s) => (
            <Button variant={tab === s.id ? "default" : "ghost"} key={s.id} onClick={() => setTab(s.id)} className={`${tab === s.id ? "tab tab-active" : "tab"} h-auto shrink-0 shadow-none`}>
              {s.tabLabel ?? `${s.date} · ${s.title}`}
            </Button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
        {!session ? (
          <>
            <section className="card">
              <h2 className="font-display text-2xl"><Bow /> Welcome</h2>
              <p className="mt-2">This site collects the key ideas from every guest speaker session this semester. Each session has its own tab with a short quiz game.</p>
            </section>
            <section className="card">
              <h2 className="font-display text-2xl"><Bow /> How to play</h2>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>Pick a session tab above.</li>
                <li>Read the key takeaways.</li>
                <li>Answer the questions — you'll see an explanation after each one.</li>
                <li>Get a perfect score for a surprise, or hit "Play again".</li>
              </ol>
            </section>
            <div className="grid gap-3 sm:grid-cols-2">
              {sessions.map((s) => {
                const count = s.games.reduce((n, g) => n + g.questions.length, 0);
                return (
                  <button key={s.id} onClick={() => setTab(s.id)} className="card text-left transition hover:-translate-y-1">
                    <span className="pill">{s.date} · {s.event}</span>
                    <p className="mt-2 font-display text-xl">{s.title}</p>
                    <p className="text-sm text-muted-foreground">{count === 0 ? "Game coming soon 🎮" : `${count} questions${s.games.some((g) => g.kind) ? " · matching & ordering" : ""}`}</p>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <section className="card">
              <span className="pill">{session.date} · {session.event}</span>
              <h2 className="mt-2 font-display text-3xl">{session.title}</h2>
              {!session.speaker && <p className="text-sm text-muted-foreground">Speaker: {session.speakers.join(", ")}</p>}
              {session.subtitle && <p className="mt-3 font-display text-lg">{session.subtitle}</p>}
              {session.intro && <p className="mt-3 leading-relaxed">{session.intro}</p>}
              {!session.takeawayCards && <>
              <hr className="ribbon-line my-6" />
              <h3 className="font-display"><Bow /> Key takeaways</h3>
              <ul className="mt-2 space-y-2">
                {session.takeaways.map((t) => (
                  <li key={t} className="flex gap-2"><span className="text-muted-foreground">♡</span>{t}</li>
                ))}
              </ul>
              </>}
            </section>
            {session.speaker && (
              <section className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <span className={session.speaker.accent === "linkedin" ? "avatar avatar-linkedin shrink-0" : "avatar shrink-0"}>{session.speaker.initials}</span>
                <div>
                  <h2 className="font-display text-2xl">{session.speaker.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{session.speaker.role}</p>
                  {session.speaker.accent === "linkedin" && <span className="chip-linkedin mt-3">LinkedIn</span>}
                </div>
              </section>
            )}
            {session.sections?.map((sec) => (
              <section key={sec.title} className="card">
                <h3 className="font-display text-2xl"><Bow /> {sec.title}</h3>
                <hr className="ribbon-line my-4" />
                <ul className="space-y-2">
                  {sec.items.map((item) => (
                    <li key={item} className="flex gap-2"><span className="text-muted-foreground">♡</span>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
            {session.callout && (
              <section className="card">
                <h3 className="font-display text-2xl"><Bow /> {session.callout.title}</h3>
                <hr className="ribbon-line my-4" />
                <p className="leading-relaxed">{session.callout.text}</p>
              </section>
            )}
            {session.takeawayCards && <section>
              <h3 className="mb-4 font-display text-xl"><Bow /> Key takeaways</h3>
              <div className="grid gap-3 sm:grid-cols-2">{session.takeaways.map((t) => <article key={t} className="card !p-5 text-sm leading-relaxed"><span className="mr-2 text-muted-foreground">♡</span>{t}</article>)}</div>
            </section>}
            {session.games.map((g) => (
              g.kind === "matching" ? <MatchingGame key={session.id + g.title} game={g} /> : g.kind === "ordering" ? <OrderingGame key={session.id + g.title} game={g} /> : <QuizGame key={session.id + g.title} game={g} />
            ))}
            {session.note && <p className="text-center text-sm italic text-muted-foreground">{session.note}</p>}
            {session.games.length === 0 && (
              <section className="card text-center">
                <p className="font-display text-2xl"><Bow /> Game coming soon 🎮</p>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
