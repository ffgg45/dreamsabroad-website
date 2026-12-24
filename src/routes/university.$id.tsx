import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { ApplyButton } from "@/components/ApplyButton";
import { BookAppointmentModal } from "@/components/BookAppointmentModal";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { PROGRAMS, UNIVERSITIES } from "@/data/malaysia";
import { ARTICLES } from "@/data/articles";

export const Route = createFileRoute("/university/$id")({ component: Page });

function Page() {
  const { id } = Route.useParams();
  const u = UNIVERSITIES.find((x) => x.id === id);
  const [apply, setApply] = useState(false);
  const [book, setBook] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader onBook={() => setBook(true)} />
      <main className="mx-auto max-w-3xl px-6 py-12">
        <Link to="/universities" className="text-sm text-primary-deep underline">All universities</Link>
        {!u ? <h1 className="mt-6 text-2xl font-bold">University not found</h1> : (
          <article>
            <img src={u.logo} alt={`${u.name} logo`} className="mt-6 h-28 max-w-full object-contain" />
            <h1 className="mt-6 text-3xl font-bold text-primary-deep">{u.name}</h1>
            <p className="mt-2 text-muted-foreground">{u.location}</p>
            {ARTICLES[u.id].map((t) => <p key={t} className="mt-4 leading-relaxed">{t}</p>)}
            <h2 className="mt-8 text-xl font-bold">Study levels</h2>
            <p className="mt-2">{u.levels}</p>
            <h2 className="mt-8 text-xl font-bold">Popular study areas</h2>
            <p className="mt-2">{PROGRAMS.filter((p) => u.programs.includes(p.id)).map((p) => p.name).join(", ")}</p>
            <h2 className="mt-8 text-xl font-bold">Before you apply</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Keep your passport, academic certificates and transcripts ready.</li>
              <li>Check the English language requirement for your programme.</li>
              <li>Confirm the current tuition fee, intake dates and campus with our counselor.</li>
              <li>Allow time for the EMGS student visa process.</li>
            </ul>
            <div className="mt-10"><ApplyButton onClick={() => setApply(true)} /></div>
          </article>
        )}
      </main>
      <Footer />
      <WhatsAppFab />
      <BookAppointmentModal open={apply || book} university={apply ? u?.name : undefined} onClose={() => { setApply(false); setBook(false); }} />
    </div>
  );
}
