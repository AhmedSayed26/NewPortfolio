import { aboutData } from "@/data/about";
import { projects } from "@/data/projects";
import { pad } from "@/lib/format";

export const numbers = [
  { value: "2+", label: "Years building production SaaS" },
  { value: pad(projects.length), label: "Projects shipped" },
  { value: "3.1", label: "GPA / 4 — B.Sc. CS & AI" },
  { value: pad(aboutData.certificates.length), label: "Certificates" },
];

export const spec = [
  { key: "Degree", value: aboutData.education.degree, aside: aboutData.education.period },
  { key: "School", value: aboutData.education.school, aside: aboutData.education.note },
  ...aboutData.certificates.map((c) => ({ key: "Certificate", value: c.name, aside: c.period })),
  { key: "Languages", value: aboutData.languages },
];
