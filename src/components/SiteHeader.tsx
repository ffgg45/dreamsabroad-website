import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import logo from "@/assets/logo.webp";
import { PHONE, PROGRAMS } from "@/data/malaysia";

const item = "block rounded-lg px-3 py-2 text-sm font-medium hover:bg-primary-soft";

export function SiteHeader({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);
  const progs = PROGRAMS.map((p) => <Link key={p.id} to="/universities" search={{ program: p.id }} onClick={() => setOpen(false)} className={item}>{p.name}</Link>);
  const drop = (label: string, links: React.ReactNode) => (
    <div className="group relative">
      <button className={`${item} flex items-center gap-1`}>{label}<ChevronDown className="size-4" /></button>
      <div className="invisible absolute left-0 top-full z-50 max-h-[70vh] w-72 overflow-y-auto rounded-xl border border-border bg-popover p-2 shadow-xl group-hover:visible group-focus-within:visible">{links}</div>
    </div>
  );
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/"><img src={logo} alt="Dreams Abroad Solution" className="h-8 w-auto md:h-9" /></Link>
        <nav className="hidden items-center gap-1 lg:flex">
          <Link to="/" className={item}>Home</Link>
          <Link to="/universities" className={item}>Universities</Link>
          {drop("Programs", progs)}
          <Link to="/" hash="services" className={item}>Services</Link>
          <Link to="/" hash="contact" className={item}>Contact</Link>
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <a href={`tel:${PHONE}`} className="hidden items-center gap-1.5 text-sm font-semibold text-primary-deep xl:flex"><Phone className="size-4" />{PHONE}</a>
          <button onClick={onBook} className="rounded-full bg-[var(--color-accent-warm)] px-5 py-2.5 text-sm font-semibold text-white">Book Appointment</button>
        </div>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-border px-4 py-3 lg:hidden">
          <Link to="/" onClick={() => setOpen(false)} className={item}>Home</Link>
          <Link to="/universities" onClick={() => setOpen(false)} className={item}>Universities</Link>
          <details><summary className={item}>Programs</summary><div className="pl-3">{progs}</div></details>
          <Link to="/" hash="services" onClick={() => setOpen(false)} className={item}>Services</Link>
          <Link to="/" hash="contact" onClick={() => setOpen(false)} className={item}>Contact</Link>
          <a href={`tel:${PHONE}`} className={item}>{PHONE}</a>
          <button onClick={() => { setOpen(false); onBook(); }} className="mt-2 w-full rounded-full bg-[var(--color-accent-warm)] py-2.5 text-sm font-semibold text-white">Book Appointment</button>
        </div>
      )}
    </header>
  );
}
