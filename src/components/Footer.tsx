import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.webp";
import { EMAIL, PHONE } from "@/data/malaysia";

/* ---------- FOOTER ---------- */
export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <img src={logo} alt="Dreams Abroad Solution" className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Helping students study in Malaysia with admissions, visas and relocation under one roof.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/universities">Universities</Link></li>
            <li><Link to="/" hash="programs">Programs</Link></li>
            <li><Link to="/" hash="services">Services</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Get in Touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-primary-deep" /> Dhaka, Bangladesh</li>
            <li className="flex items-start gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-primary-deep" /> <a href={`tel:${PHONE}`}>{PHONE}</a></li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-primary-deep" /> <a href={`mailto:${EMAIL}`} className="break-all">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Dreams Abroad Solution. All rights reserved.
      </div>
    </footer>
  );
}

