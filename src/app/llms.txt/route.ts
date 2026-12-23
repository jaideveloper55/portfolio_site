import { experience, faqs, process as steps, profile, projects, services, skills } from "@/lib/content";
import { siteDescription, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// A plain-text version of the page for AI tools (llmstxt.org), built from the same content.
export function GET() {
  const text = `# ${profile.name}

> ${siteDescription}

- Role: ${profile.role}
- Location: ${profile.location}, ${profile.timezone}
- Email: ${profile.email}
- Phone and WhatsApp: ${profile.phone}
- [Portfolio website](${siteUrl})
- [Resume (PDF)](${siteUrl}${profile.resume})
- [LinkedIn](${profile.linkedin})
- [GitHub](${profile.github})

## Services

${services.map((s) => `- ${s.title}: ${s.body} Built before: ${s.proof}.`).join("\n")}

## Projects

${projects
  .map(
    (p) =>
      `### ${p.title}\n\n${p.kind}. ${p.summary}\n\n${p.built.map((b) => `- ${b}`).join("\n")}\n- Built with: ${p.stack.join(", ")}${p.link ? `\n- [${p.link.label}](${p.link.href})` : ""}`,
  )
  .join("\n\n")}

## Experience

${experience.map((e) => `- ${e.role}, ${e.company}, ${e.place} (${e.period})${e.points.length ? `: ${e.points.join(" ")}` : ""}`).join("\n")}

## Skills

${skills.map((g) => `- ${g.group}: ${g.items.join(", ")}`).join("\n")}

## How a project runs

${steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## Questions and answers

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
