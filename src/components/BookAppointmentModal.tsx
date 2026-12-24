import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { EMAIL, PHONE, WHATSAPP } from "@/data/malaysia";

export function BookAppointmentModal({ open, onClose, university }: { open: boolean; onClose: () => void; university?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [wa, setWa] = useState("");
  useEffect(() => { if (!open) setStatus("idle"); }, [open]);
  if (!open) return null;
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setWa(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n"))}`);
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, email: data.Email, _subject: `New application${university ? `: ${university}` : ""}` }),
      });
      const json = await res.json();
      setStatus(res.ok && String(json.success) === "true" ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };
  const input = "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm";
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary-deep/60" onClick={onClose} />
      <div role="dialog" aria-modal="true" className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card p-6 text-foreground shadow-2xl">
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 cursor-pointer"><X className="size-5" /></button>
        <h3 className="pr-8 text-xl font-semibold text-primary-deep">{university ? `Apply for ${university}` : "Book Free Consultation"}</h3>
        {status === "sent" ? (
          <p className="mt-4">Your request has been sent. Our counselor will contact you.</p>
        ) : (
          <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
            {university && <label className="text-sm sm:col-span-2">University<input name="University" value={university} readOnly className={`${input} font-semibold`} /></label>}
            <label className="text-sm">Full name<input name="Name" required className={input} /></label>
            <label className="text-sm">Email<input name="Email" type="email" required className={input} /></label>
            <label className="text-sm">Phone / WhatsApp<input name="Phone" type="tel" required className={input} /></label>
            <label className="text-sm">Purpose<select name="Purpose" className={input}><option>University Admission</option><option>Study Visa</option><option>General Consultation</option></select></label>
            <label className="text-sm">Preferred date<input name="Date" type="date" required className={input} /></label>
            <label className="text-sm">Preferred time<input name="Time" type="time" required className={input} /></label>
            {status === "failed" && <p role="alert" className="text-sm text-red-600 sm:col-span-2">Your request was not sent. <a href={wa} target="_blank" rel="noopener" className="underline">Send it on WhatsApp</a> or call {PHONE}.</p>}
            <button disabled={status === "sending"} className="cursor-pointer rounded-full bg-[#0755d1] py-3 text-sm font-semibold text-white hover:bg-[#063f9c] disabled:opacity-60 sm:col-span-2">{status === "sending" ? "Sending…" : "Submit"}</button>
          </form>
        )}
      </div>
    </div>
  );
}
