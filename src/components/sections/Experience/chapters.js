import { aboutData } from "@/data/about";
import { experiences } from "@/data/experience";

const { education, certificates } = aboutData;
const itiCert = certificates.find((c) => /ITI/.test(c.name));
const samsungCert = certificates.find((c) => /Samsung/.test(c.name));
const yearOf = (period) => period.match(/\d{4}/)?.[0] ?? "";

// The story, oldest first: each chapter is one panel of the horizontal track.
// Jobs carry `exp`; the others a two-line title and a text.
export const chapters = [
  {
    year: yearOf(education.period),
    label: "The beginning",
    title: ["Where it", "started"],
    text: `${education.degree} at ${education.school}, ${education.period}. Algorithms, systems and AI by day, the web by night.`,
  },
  itiCert && {
    year: yearOf(itiCert.period),
    label: "First framework",
    title: ["Learning to", "ship"],
    text: `${itiCert.name}, ${itiCert.period}. Components, routing and services: the first real taste of building interfaces for others.`,
  },
  samsungCert && {
    year: yearOf(samsungCert.period),
    label: "Leveling up",
    title: ["Graduated,", "hungry"],
    text: `${education.note}, then ${samsungCert.name} (${samsungCert.period}). Ready for production.`,
  },
  ...experiences.map((exp) => ({ year: yearOf(exp.period), label: exp.company, exp })),
].filter(Boolean);
