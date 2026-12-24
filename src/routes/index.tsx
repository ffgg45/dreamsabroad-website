import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { GraduationCap, Users, ArrowRight, ChevronDown, Plane, FileCheck, Headphones, } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { BookAppointmentModal } from "@/components/BookAppointmentModal";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import hero from "@/assets/hero.webp";
import { Footer } from "@/components/Footer";
import { HeroSearch } from "@/components/HeroSearch";
import { PROGRAMS, UNIVERSITIES } from "@/data/malaysia";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Study in Malaysia — Dreams Abroad Solution" },
      { name: "description", content: "University admission, student visa and pre-departure support for studying in Malaysia." },
    ],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState(false);
  const book = () => setOpen(true);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader onBook={book} />

      <Hero onBook={book} />
      <LogoCarousel />
      <Programs />
      <WhyUs />
      <Services />
      <Process />
      <FAQ />
      <FinalCTA onBook={book} />
      <Footer />

      <WhatsAppFab />
      <BookAppointmentModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative z-20 bg-[#eaf4ff]">
      <div className="relative mx-auto flex max-w-[1932px] flex-col [container-type:inline-size] lg:block">
        <img src={hero} alt="Student in Kuala Lumpur. Study in Malaysia with confidence" width={1932} height={814} className="order-2 aspect-square w-full object-cover object-[95%_top] lg:aspect-[1932/814]" />
        <h1 className="sr-only max-lg:hidden">Study in Malaysia with Confidence</h1>
        <div className="px-5 py-7 text-center lg:contents">
          <div className="lg:hidden">
            <p className="text-sm font-semibold text-[#0755d1]">Your Trusted B2B Partner in Malaysia</p>
            <h1 className="mt-2 text-4xl font-bold text-primary-deep">Study in Malaysia with Confidence</h1>
            <p className="mt-3 text-muted-foreground">Partner with us for seamless student recruitment and global opportunities.</p>
          </div>
          <HeroSearch className="mt-5 h-14 lg:absolute lg:left-[7.7%] lg:top-[62.2%] lg:mt-0 lg:h-[4.25cqw] lg:w-[42.45%] lg:text-[1.2cqw]" />
          <button onClick={onBook} className="mt-4 rounded-full border-2 border-[#0755d1] bg-white px-8 py-3 font-semibold text-[#0755d1] lg:absolute lg:left-[18.2%] lg:top-[75.5%] lg:mt-0 lg:h-[4cqw] lg:w-[18.85%] lg:p-0 lg:text-[1.2cqw]">Book Appointment</button>
        </div>
      </div>
    </section>
  );
}

function LogoCarousel() {
  const logos = UNIVERSITIES.filter((u) => u.logo);
  return (
    <section aria-label="Universities" className="overflow-hidden border-y border-border bg-white py-8">
      <div className="marquee flex w-max items-center">
        {[0, 1, 2, 3].flatMap((n) => logos.map((u) => (
          <img key={`${n}-${u.id}`} src={u.logo} alt={n ? "" : u.name} aria-hidden={n > 0} className="mx-7 h-16 w-44 shrink-0 object-contain md:h-20 md:w-52" />
        )))}
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section id="programs" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Header eyebrow="Programs" title="Choose what you want to study" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((p) => (
            <Link key={p.id} to="/universities" search={{ program: p.id }} className="rounded-2xl border border-border bg-card p-6 hover:border-primary">
              <GraduationCap className="size-7 text-primary-deep" />
              <h3 className="mt-3 font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{UNIVERSITIES.filter((u) => u.programs.includes(p.id)).length} universities</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY US ---------- */
function WhyUs() {
  const items = [
    { icon: <Headphones className="size-6" />, t: "Free Consultation", d: "Talk to our counselors at zero cost — get clarity before you commit." },
    { icon: <Users className="size-6" />,      t: "Expert Counselors",  d: "Years of placement experience for Malaysia." },
    { icon: <FileCheck className="size-6" />,  t: "End-to-End Visa",    d: "From documents to interview prep — we handle the paperwork." },
    { icon: <Plane className="size-6" />,      t: "Pre-Departure Care", d: "Forex, accommodation, airport pickup — we set you up to land smoothly." },
  ];
  return (
    <section className="bg-primary-soft/40 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Header
          eyebrow="Why Choose Us"
          title="A partner for the whole journey"
          subtitle="Not just admissions. Not just visas. Everything that gets you settled in Malaysia."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <div key={i.t} className="rounded-2xl border border-border bg-card p-6 transition hover:shadow-[var(--shadow-soft)]">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">{i.icon}</div>
              <h3 className="mt-4 font-semibold">{i.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  const items = [
    { t: "University Admission",   d: "Shortlisting, applications, offer letters." },
    { t: "Visa Processing",         d: "End-to-end visa filing & interview prep." },
    { t: "Scholarship Guidance",    d: "Find and apply for every dollar you qualify for." },
    { t: "Document & SOP Support", d: "Professional editing for SOPs, LORs, CVs." },
    { t: "Pre-Departure Support",  d: "Forex, accommodation & travel coordination." },
  ];
  return (
    <section id="services" className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Header eyebrow="Services" title="What we handle for you" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <div key={s.t} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7">
              <div className="text-xs font-bold uppercase tracking-widest text-primary/70">
                0{i + 1}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              <ArrowRight className="absolute right-6 top-7 size-5 text-muted-foreground transition-all group-hover:right-5 group-hover:text-primary-deep" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */
function Process() {
  const steps = [
    "Free Consultation",
    "University Selection",
    "Document & Visa Processing",
    "Pre-Departure",
    "Fly to Malaysia",
  ];
  return (
    <section className="bg-primary-deep py-20 text-primary-foreground md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Header dark eyebrow="How It Works" title="Five steps to your boarding pass" />
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-primary-foreground/15 md:block" />
          <ol className="grid gap-8 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s} className="relative text-center">
                <div className="relative z-10 mx-auto flex size-14 items-center justify-center rounded-full bg-[var(--color-accent-warm)] text-lg font-bold text-white shadow-[var(--shadow-warm)]">
                  {i + 1}
                </div>
                <h4 className="mt-4 text-sm font-semibold">{s}</h4>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const faqs = [
    { q: "How long does the visa process take?", a: "On average, 4–12 weeks for a Malaysian student pass. Our team helps you avoid the common delays." },
    { q: "What documents will I need?", a: "Passport, academic transcripts, statement of purpose, financial proof and language test scores. We share a Malaysia checklist on day one." },
    { q: "Do you charge for the first consultation?", a: "No — your first counseling session is completely free." },
    { q: "Can I apply for a scholarship through you?", a: "Yes. We actively help shortlist and apply for merit-based and need-based scholarships in Malaysia." },
    { q: "Do you help after I land in Malaysia?", a: "Yes — airport pickup, accommodation guidance and first-month settlement support are part of our pre-departure package." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Header eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-medium">{f.q}</span>
                <ChevronDown className={`size-5 shrink-0 text-muted-foreground transition ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="border-t border-border px-5 py-4 text-sm text-muted-foreground">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA({ onBook }: { onBook: () => void }) {
  return (
    <section className="px-4 pb-16 pt-4 md:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary-deep p-10 text-center text-primary-foreground md:p-16">
        <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-[var(--color-accent-warm)]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-primary/40 blur-3xl" />
        <h2 className="relative text-3xl font-bold md:text-5xl">Ready to start your journey?</h2>
        <p className="relative mx-auto mt-3 max-w-xl text-primary-foreground/80">
          One free conversation. Zero pressure. Real next steps for studying in Malaysia.
        </p>
        <button
          onClick={onBook}
          className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-warm)] px-8 py-4 font-semibold text-white shadow-[var(--shadow-warm)] transition hover:brightness-105"
        >
          Book Appointment <ArrowRight className="size-4" />
        </button>
      </div>
    </section>
  );
}

/* ---------- shared ---------- */
function Header({ eyebrow, title, subtitle, dark }: { eyebrow: string; title: string; subtitle?: string; dark?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className={`text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-[var(--color-accent-warm)]" : "text-primary"}`}>
        {eyebrow}
      </div>
      <h2 className={`mt-3 text-3xl font-bold tracking-tight md:text-4xl ${dark ? "text-primary-foreground" : ""}`}>
        {title}
      </h2>
      {subtitle && <p className={`mt-3 ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{subtitle}</p>}
    </div>
  );
}

