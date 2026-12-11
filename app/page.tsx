import { profile, projects, blogs, videos, experience } from "@/lib/data";
import ThemeToggle from "@/components/ThemeToggle";
import Typewriter from "@/components/Typewriter";

const nav = ["About", "Projects", "Blogs", "YouTube", "Experience", "Contact"];
const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90";
const h2 = "mb-8 text-3xl font-bold tracking-tight sm:text-4xl";

export default function Home() {
  const initials = profile.name.split(" ").map((s) => s[0]).join("");
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-3 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-bold text-bg">{initials}</span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>
          <nav className="hidden gap-7 text-sm text-muted md:flex" aria-label="Main">
            {nav.map((n) => (<a key={n} href={`#${n.toLowerCase()}`} className="hover:text-fg">{n}</a>))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl flex-col items-center justify-center px-5 py-20 text-center">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgb(var(--accent)/0.12),transparent_60%)]" />
          <p className="mb-6 text-sm font-medium text-accent"><Typewriter words={profile.roles} /></p>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
            Hey, I’m <span className="text-accent">{profile.name}</span>
            <br />{profile.headline}
          </h1>
          <p className="mt-8 max-w-2xl leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={profile.links.booking} className={`${btn} bg-accent text-bg`}>Book 1:1 Call</a>
            <a href="#contact" className={`${btn} border border-line`}>Let’s Connect</a>
            <a href={profile.links.resume} className={`${btn} bg-card`}>View Resume</a>
          </div>
          <a href={profile.links.discord} className={`${btn} mt-6 bg-card font-medium`}>Join the DevOps Discord Community</a>
          <p className="mt-3 text-xs text-muted">Free community • No spam • Real discussions</p>
        </section>

        <section id="about" className="mx-auto max-w-4xl px-5 py-20">
          <h2 className={h2}>About</h2>
          <p className="max-w-2xl leading-relaxed text-muted">{profile.about}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {profile.skills.map((s) => (<li key={s} className="rounded-full border border-line bg-card px-4 py-1.5 text-sm">{s}</li>))}
          </ul>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
          <h2 className={h2}>Projects</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className="rounded-xl border border-line bg-card p-6 transition-colors hover:border-accent">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
                <p className="mt-4 text-xs text-accent">{p.tags.join(", ")}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="blogs" className="mx-auto max-w-4xl px-5 py-20">
          <h2 className={h2}>Blogs</h2>
          <ul className="divide-y divide-line border-y border-line">
            {blogs.map((b) => (
              <li key={b.title}>
                <a href={b.href} className="flex items-baseline justify-between gap-4 py-4 hover:text-accent">
                  <span className="font-medium">{b.title}</span>
                  <time className="shrink-0 text-sm text-muted">{b.date}</time>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="youtube" className="mx-auto max-w-6xl px-5 py-20">
          <h2 className={h2}>YouTube</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {videos.map((v) => (
              <a key={v.title} href={v.href} target="_blank" rel="noreferrer" className="group">
                <div className="grid aspect-video place-items-center rounded-xl border border-line bg-card text-3xl text-accent group-hover:border-accent">▶</div>
                <p className="mt-3 text-sm font-medium">{v.title}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-4xl px-5 py-20">
          <h2 className={h2}>Experience</h2>
          <ol className="space-y-8 border-l border-line pl-6">
            {experience.map((e) => (
              <li key={e.role + e.org} className="relative">
                <span aria-hidden className="absolute -left-[1.78rem] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
                <h3 className="font-semibold">{e.role}, {e.org}</h3>
                <p className="text-sm text-muted">{e.period}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="mx-auto max-w-4xl px-5 py-20 text-center">
          <h2 className={h2}>Let’s build something reliable</h2>
          <p className="mx-auto max-w-xl text-muted">Need help with Kubernetes, pipelines, or cloud costs? Send an email or book a call.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={profile.links.email} className={`${btn} bg-accent text-bg`}>Send an email</a>
            <a href={profile.links.github} className={`${btn} border border-line`}>GitHub</a>
            <a href={profile.links.linkedin} className={`${btn} border border-line`}>LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} {profile.name}</footer>

      <a href={profile.links.booking} className="fixed bottom-5 right-5 z-40 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg shadow-lg">Book a Call</a>
    </>
  );
}
