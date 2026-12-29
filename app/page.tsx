import { recentSessions } from "@/constants";
import { getSubjectColor } from "@/lib/utils";

const Page = () => {
  return (
    <div className="min-h-screen w-full">
      {/* Top Navbar */}
      <header className="navbar animate-in fade-in slide-in-from-top-2 duration-500">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/images/logo.svg"
            alt="Converso logo"
            className="size-9 rounded-xl object-contain"
          />
          <span className="text-lg font-bold tracking-tight text-foreground">
            Converso
          </span>
        </a>

        <nav className="nav-pill hidden sm:flex">
          <a
            href="#top"
            className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-white transition-colors"
          >
            Home
          </a>
          <a
            href="#companions"
            className="rounded-full px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Companions
          </a>
          <a
            href="#recent-sessions"
            className="rounded-full px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Recent Sessions
          </a>
        </nav>

        <span className="rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
          {recentSessions.length} Available
        </span>
      </header>

      {/* Main Content — Full Width */}
      <main id="top">
        {/* Soft Aurora Intro Band */}
        <section className="aurora-panel px-6 py-7 sm:px-8 sm:py-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between animate-in fade-in slide-in-from-bottom-3 duration-500 fill-mode-both">
          <div>
            <span className="cta-badge inline-flex items-center">
              AI Teaching Platform
            </span>
            <h1 className="mt-3 text-foreground">Popular Companions</h1>
            <p className="mt-1 text-sm text-slate-600 max-w-xl">
              Learn naturally through voice-guided AI companions across your
              subjects.
            </p>
          </div>

          <div className="w-full sm:w-56">
            <div className="h-2.5 w-full rounded-full bg-white/75 p-0.5 overflow-hidden">
              <div className="spectrum-bar h-full w-full rounded-full" />
            </div>
            <p className="mt-2 text-xs font-medium text-slate-600 sm:text-right">
              {recentSessions.length} ready-to-preview sessions
            </p>
          </div>
        </section>

        {/* Companions Grid */}
        <section id="companions" className="companions-grid">
          {recentSessions.map((session, index) => (
            <article
              key={session.id}
              className="companion-card animate-in fade-in slide-in-from-bottom-3 duration-500 fill-mode-both"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex size-10 items-center justify-center rounded-2xl shrink-0"
                    style={{ backgroundColor: getSubjectColor(session.subject) }}
                  >
                    <img
                      src={`/icons/${session.subject}.svg`}
                      alt={session.subject}
                      className="size-5 object-contain opacity-90"
                    />
                  </div>
                  <span className="subject-badge">{session.subject}</span>
                </div>

                <span className="companion-bookmark" aria-label="Bookmark">
                  <img
                    src="/icons/bookmark.svg"
                    alt=""
                    className="size-3.5"
                  />
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold tracking-tight text-foreground">
                  {session.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {session.topic}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className={
                      index % 2 === 0
                        ? "spectrum-bar h-full rounded-full"
                        : "spectrum-bar-cool h-full rounded-full"
                    }
                    style={{ width: `${Math.round((session.duration / 45) * 100)}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground tabular-nums">
                    <img src="/icons/clock.svg" alt="" className="size-3.5 opacity-70" />
                    {session.duration} mins
                  </span>
                  <span className="btn-primary !px-4 !py-1.5 !text-xs">
                    Launch Lesson
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Bottom Home Section: Recent Sessions Table + CTA Card */}
        <section id="recent-sessions" className="home-section">
          <div className="companion-list animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both">
            <div className="mb-4">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Recent Sessions
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Your available companion sessions at a glance.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border/80 text-xs font-medium text-muted-foreground">
                    <th className="pb-3 pr-4 font-medium">Lessons</th>
                    <th className="pb-3 px-4 font-medium">Subject</th>
                    <th className="pb-3 pl-4 text-right font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {recentSessions.map((session) => (
                    <tr
                      key={session.id}
                      className="transition-colors hover:bg-muted/60"
                    >
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex size-11 shrink-0 items-center justify-center rounded-2xl"
                            style={{ backgroundColor: session.color }}
                          >
                            <img
                              src={`/icons/${session.subject}.svg`}
                              alt={session.subject}
                              className="size-5 object-contain opacity-90"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              {session.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {session.topic}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="subject-badge">{session.subject}</span>
                      </td>
                      <td className="py-3.5 pl-4 text-right text-sm font-semibold tabular-nums text-foreground">
                        {session.duration} mins
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="cta-section animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 fill-mode-both">
            <span className="cta-badge">Start learning your way.</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Build and Personalize Learning Companion
            </h2>
            <p className="text-sm text-slate-600">
              Pick a name, subject, voice &amp; personality — and start learning
              through voice conversations that feel natural and fun.
            </p>
            <div className="w-full rounded-[22px] bg-[#0e0f12] p-4 flex items-center justify-center">
              <img
                src="/images/cta.svg"
                alt="Build a learning companion"
                className="w-full max-w-[240px] h-auto"
              />
            </div>
            <span className="btn-primary w-full sm:w-auto">
              <img src="/icons/plus.svg" alt="" className="size-3.5" />
              Build a New Companion
            </span>
          </aside>
        </section>
      </main>
    </div>
  );
};

export default Page;
