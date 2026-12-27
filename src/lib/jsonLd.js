import { aboutData } from "@/data/about";
import { heroData } from "@/data/personal";
import { projects } from "@/data/projects";
import { SocialLinks } from "@/data/socialLinks";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

const personId = `${siteUrl}/#person`;
// public profiles only: the WhatsApp link is a phone number
const profiles = SocialLinks.filter((s) => ["LinkedIn", "GitHub"].includes(s.name)).map((s) => s.url);
const job = aboutData.experience[0];

/** schema.org description of the page: who it is about, and the work shown on it. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: `${heroData.firstName} ${heroData.lastName}`,
      jobTitle: heroData.role,
      description: heroData.intro,
      url: siteUrl,
      sameAs: profiles,
      address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
      alumniOf: { "@type": "CollegeOrUniversity", name: aboutData.education.school },
      worksFor: { "@type": "Organization", name: job.company, url: job.url },
      knowsAbout: aboutData.skills["Core Stack"],
    },
    {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: projects.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: project.liveUrl || project.githubUrl,
          image: `${siteUrl}${project.image}`,
          keywords: project.technologies.join(", "),
          creator: { "@id": personId },
        },
      })),
    },
  ],
};
