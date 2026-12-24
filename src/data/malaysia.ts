import lincoln from "@/assets/logos/lincoln.webp";
import mahsa from "@/assets/logos/mahsa.webp";
import ucsi from "@/assets/logos/ucsi.webp";
import mmu from "@/assets/logos/mmu.webp";
import city from "@/assets/logos/city.webp";
import apu from "@/assets/logos/apu.webp";
import help from "@/assets/logos/help.webp";
import inti from "@/assets/logos/inti.webp";
import limkokwing from "@/assets/logos/limkokwing.webp";
import segi from "@/assets/logos/segi.webp";
import sunway from "@/assets/logos/sunway.webp";
import taylors from "@/assets/logos/taylors.webp";
import unisza from "@/assets/logos/unisza.webp";
export const PROGRAMS = [
  { id: "business", name: "Business & Management", words: "mba bba business management marketing" },
  { id: "it", name: "IT & Computer Science", words: "it cse computer software data cyber ai" },
  { id: "engineering", name: "Engineering", words: "engineering mechanical civil electrical" },
  { id: "accounting", name: "Accounting & Finance", words: "accounting finance acca banking" },
  { id: "health", name: "Health Sciences", words: "medicine mbbs nursing pharmacy health medical" },
  { id: "hospitality", name: "Hospitality & Tourism", words: "hotel tourism culinary hospitality" },
  { id: "design", name: "Design & Creative Arts", words: "design multimedia fashion media animation" },
  { id: "law", name: "Law", words: "law llb" },
];
export const UNIVERSITIES: { id: string; name: string; location: string; levels: string; programs: string[]; logo?: string }[] = [
  { id: "taylors", name: "Taylor's University", location: "Subang Jaya, Selangor", levels: "Diploma, Bachelor, Masters, PhD", programs: "business it hospitality design engineering health law".split(" "), logo: taylors },
  { id: "sunway", name: "Sunway University", location: "Bandar Sunway, Selangor", levels: "Diploma, Bachelor, Masters", programs: "business it hospitality design accounting health".split(" "), logo: sunway },
  { id: "apu", name: "Asia Pacific University (APU)", location: "Bukit Jalil, Kuala Lumpur", levels: "Foundation, Diploma, Bachelor, Masters", programs: "business it engineering design accounting".split(" "), logo: apu },
  { id: "inti", name: "INTI International University", location: "Nilai, Negeri Sembilan", levels: "Foundation, Diploma, Bachelor, Masters, PhD", programs: "business it engineering hospitality health".split(" "), logo: inti },
  { id: "segi", name: "SEGi University", location: "Kota Damansara, Selangor", levels: "Foundation, Diploma, Bachelor, Masters, PhD", programs: "business it engineering health hospitality accounting".split(" "), logo: segi },
  { id: "help", name: "HELP University", location: "Damansara Heights, Kuala Lumpur", levels: "Foundation, Diploma, Bachelor, Masters, PhD", programs: "business it accounting law".split(" "), logo: help },
  { id: "unisza", name: "UniSZA (Universiti Sultan Zainal Abidin)", location: "Kuala Terengganu, Terengganu", levels: "Diploma, Bachelor, Masters, PhD", programs: "business it health law accounting".split(" "), logo: unisza },
  { id: "limkokwing", name: "Limkokwing University", location: "Cyberjaya, Selangor", levels: "Foundation, Diploma, Bachelor, Masters", programs: "design it business hospitality".split(" "), logo: limkokwing },
  { id: "ucsi", name: "UCSI University", location: "Cheras, Kuala Lumpur", levels: "Foundation, Bachelor, PhD", programs: "business engineering health hospitality it".split(" "), logo: ucsi },
  { id: "mmu", name: "Multimedia University (MMU)", location: "Cyberjaya, Selangor", levels: "Foundation, Bachelor, Masters, PhD", programs: "it engineering business design law".split(" "), logo: mmu },
  { id: "mahsa", name: "MAHSA University", location: "Jenjarom, Selangor", levels: "Diploma, Bachelor, Masters", programs: "health business".split(" "), logo: mahsa },
  { id: "lincoln", name: "Lincoln University College", location: "Petaling Jaya, Selangor", levels: "Diploma, Bachelor, Masters, PhD", programs: "health business it engineering".split(" "), logo: lincoln },
  { id: "city", name: "City University Malaysia", location: "Petaling Jaya, Selangor", levels: "Bachelor, Masters", programs: "business it design hospitality".split(" "), logo: city },
];

const STOP = ["in", "at", "of", "the", "malaysia", "university", "universities", "study", "program", "course", "and", "&"];
export function search(q: string) {
  const clean = (v: string) => v.toLowerCase().replace(/['’]/g, "");
  const terms = clean(q).split(/[\s,]+/).filter((t) => t && !STOP.includes(t));
  if (!q.trim()) return { programs: [], universities: [] };
  const has = (text: string) => {
    const words = clean(text).split(/[^a-z0-9]+/);
    return terms.every((t) => words.some((w) => w.startsWith(t)));
  };
  return {
    programs: PROGRAMS.filter((p) => terms.length && has(`${p.name} ${p.words}`)),
    universities: UNIVERSITIES.filter((u) =>
      has([u.id, u.name, u.location, u.levels, ...PROGRAMS.filter((p) => u.programs.includes(p.id)).map((p) => `${p.name} ${p.words}`)].join(" ")),
    ),
  };
}
export const PHONE = "01622-855899";
export const WHATSAPP = "8801622855899";
export const EMAIL = "social.dreamsabroad@gmail.com";
