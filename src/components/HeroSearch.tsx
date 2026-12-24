import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { search } from "@/data/malaysia";

export function HeroSearch({ className = "" }: { className?: string }) {
  const [q, setQ] = useState("");
  const go = useNavigate();
  const r = search(q);
  const item = "block px-5 py-2.5 text-sm hover:bg-primary-soft focus:bg-primary-soft";
  return (
    <form className={`relative ${className}`} onSubmit={(e) => { e.preventDefault(); go({ to: "/universities", search: { q } }); }}>
      <div className="flex h-full items-center gap-2 rounded-full border border-border bg-white p-1 pl-4 shadow-md">
        <Search className="size-5 shrink-0 text-slate-500" />
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search universities or programs" placeholder="e.g. MBA in Malaysia" className="min-w-0 flex-1 bg-transparent text-slate-900 outline-none" />
        <button className="h-full min-h-10 rounded-full bg-[#0755d1] px-[6%] text-sm font-semibold text-white">Search</button>
      </div>
      {q.trim() && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-border bg-white py-2 text-left shadow-xl">
          {r.programs.map((p) => <Link key={p.id} to="/universities" search={{ q: "", program: p.id }} className={item}><b>{p.name}</b> · see universities</Link>)}
          {r.universities.map((u) => <Link key={u.id} to="/university/$id" params={{ id: u.id }} className={item}>{u.name}, {u.location}</Link>)}
          {!r.programs.length && !r.universities.length && <p className={item}>No match. Try “MBA”, “IT” or “Sunway”.</p>}
        </div>
      )}
    </form>
  );
}
