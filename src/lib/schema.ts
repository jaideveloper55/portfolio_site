import { faqs, profile, projects, services, skills } from "./content";
import { siteDescription, siteTitle, siteUrl } from "./site";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

// One linked graph, built from the same content the page shows, so the two can't drift apart.
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: profile.name,
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#page`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      alternateName: profile.shortName,
      url: siteUrl,
      jobTitle: profile.role,
      description: siteDescription,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Bharath Institute of Higher Education and Research" },
      sameAs: [profile.linkedin, profile.github],
      knowsAbout: [
        ...skills.filter((g) => g.group !== "Practice").flatMap((g) => g.items),
        "Answer engine optimization",
        "Generative engine optimization",
      ],
      makesOffer: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.body, provider: { "@id": personId } },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#projects`,
      name: `Projects by ${profile.shortName}`,
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          headline: p.kind,
          description: p.summary,
          keywords: p.stack.join(", "),
          contributor: { "@id": personId },
          ...(p.link ? { url: p.link.href } : {}),
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      isPartOf: { "@id": websiteId },
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const jsonLd = JSON.stringify(graph).replace(/</g, "\\u003c");
