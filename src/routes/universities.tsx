import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { ApplyButton } from "@/components/ApplyButton";
import { BookAppointmentModal } from "@/components/BookAppointmentModal";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import kl from "@/assets/kuala-lumpur.webp";
import { PROGRAMS, UNIVERSITIES, search } from "@/data/malaysia";

export const Route = createFileRoute("/universities")({
  validateSearch: (s: Record<string, unknown>): { q?: string; program?: string } => ({
    q: typeof s.q === "string" ? s.q : undefined,
    program: typeof s.program === "string" ? s.program : undefined,
  }),
  head: () => ({ meta: [{ title: "Universities in Malaysia — Dreams Abroad Solution" }] }),
  component: Page,
});

const ARTICLE = [
  "Malaysia is one of Asia’s popular study destinations. Students can earn recognised degrees, usually taught in English, at a cost that is often lower than in the UK, Australia or the USA.",
  "Many private universities work with overseas partners, so some programmes offer a dual award or a transfer route. You can begin in Malaysia and keep international options open.",
  "For students from Bangladesh, Malaysia is a short flight away. It is a multicultural country where halal food is easy to find and daily life feels familiar.",
  "Student visas are handled through Education Malaysia Global Services (EMGS). Part-time work is allowed only under limited conditions, so plan your budget without depending on it.",
];

function Page() {
  const { q = "", program = "" } = Route.useSearch();
  const go = Route.useNavigate();
  const [intro] = useState(!q && !program);
  const [level, setLevel] = useState("");
  const [place, setPlace] = useState("");
  const [apply, setApply] = useState<string | null>(null);
  const [book, setBook] = useState(false);
  const state = (l: string) => l.split(", ").pop()!;
  const list = (q.trim() ? search(q).universities : UNIVERSITIES).filter(
    (u) => (!program || u.programs.includes(program)) && (!level || u.levels.split(", ").includes(level)) && (!place || state(u.location) === place),
  );
  const set = (next: { q?: string; program?: string }) => go({ search: { q, program, ...next }, replace: true, resetScroll: false });
  const field = "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm";
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader onBook={() => setBook(true)} />
      {intro && (
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2">
          <article>
            <h1 className="text-3xl font-bold text-primary-deep md:text-4xl">Why students choose Malaysia</h1>
            {ARTICLE.map((t) => <p key={t} className="mt-4 text-foreground/80">{t}</p>)}
          </article>
          <img src={kl} alt="Petronas Twin Towers, Kuala Lumpur" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
        </section>
      )}
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-8">
        <h2 className="text-center text-3xl font-bold">Find your university in Malaysia</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit space-y-5 rounded-2xl border border-border bg-card p-5 text-sm lg:sticky lg:top-24">
            <h3 className="font-semibold">Filter your search</h3>
            <label className="block">Search by name<input value={q} onChange={(e) => set({ q: e.target.value })} placeholder="University name" className={field} /></label>
            <fieldset>
              <legend>Level of interest</legend>
              {["", "Foundation", "Diploma", "Bachelor", "Masters", "PhD"].map((l) => (
                <label key={l} className="mt-1.5 flex cursor-pointer gap-2"><input type="radio" name="level" checked={level === l} onChange={() => setLevel(l)} />{l || "Any level"}</label>
              ))}
            </fieldset>
            <label className="block">Location<select value={place} onChange={(e) => setPlace(e.target.value)} className={field}><option value="">All locations</option>{[...new Set(UNIVERSITIES.map((u) => state(u.location)))].map((l) => <option key={l}>{l}</option>)}</select></label>
            <label className="block">Program<select value={program} onChange={(e) => set({ program: e.target.value })} className={field}><option value="">All programs</option>{PROGRAMS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          </aside>
          <div>
            <p className="mb-4 text-sm text-muted-foreground">{list.length} universities found</p>
            <div className="grid gap-5 sm:grid-cols-2">
              {list.map((u) => (
                <article key={u.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:shadow-lg">
                  <div className="flex h-36 items-center justify-center rounded-xl bg-white p-3"><img src={u.logo} alt={`${u.name} logo`} className="max-h-full max-w-full object-contain" /></div>
                  <h3 className="mt-4 font-semibold">{u.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-4" />{u.location}</p>
                  <p className="mb-4 mt-1 flex-1 text-sm text-muted-foreground">{u.levels}</p>
                  <ApplyButton onClick={() => setApply(u.name)} />
                  <Link to="/university/$id" params={{ id: u.id }} className="mt-2 rounded-full border border-[#0755d1] py-2 text-center text-sm font-semibold text-[#0755d1] transition hover:bg-primary-soft">See details</Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
      <BookAppointmentModal open={book || !!apply} university={apply ?? undefined} onClose={() => { setApply(null); setBook(false); }} />
    </div>
  );
}
