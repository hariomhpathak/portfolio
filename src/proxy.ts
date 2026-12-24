import { NextResponse, type NextRequest } from "next/server";
import { journey, profile, projects, skillGroups, socials } from "./data/portfolio";

const siteUrl = "https://www.hariompathak.in";

const linkList = socials.map((s) => `- ${s.label}: ${s.href}`).join("\n");

function homeMarkdown() {
  const projectSections = projects
    .map((project) => {
      const links = [
        project.live ? `[Live](${project.live})` : null,
        project.github ? `[GitHub](${project.github})` : null,
      ].filter(Boolean);
      return [
        `### ${project.title} (${project.year}, ${project.status})`,
        project.description,
        `Tags: ${project.tags.join(", ")}`,
        links.length ? `Links: ${links.join(" · ")}` : null,
      ]
        .filter(Boolean)
        .join("\n\n");
    })
    .join("\n\n");

  const skillSections = skillGroups
    .map(
      (group) =>
        `### ${group.title}\n\n${group.skills.map((s) => `- ${s.name} — ${s.level}`).join("\n")}`
    )
    .join("\n\n");

  const journeyItems = journey
    .map((item) => `- **${item.year}** — ${item.title}. ${item.description}`)
    .join("\n");

  return [
    `# ${profile.name} — ${profile.role}`,
    `> ${profile.bio[0]}`,
    `Based in ${profile.location}. ${profile.availability}.`,
    profile.bio.slice(1).join("\n\n"),
    `## Pages\n\n- [Home](${siteUrl}/)\n- [About](${siteUrl}/about)\n- [Contact](${siteUrl}/contact)`,
    `## Currently\n\n${profile.currently.map((item) => `- ${item}`).join("\n")}`,
    `## Work\n\n${projectSections}`,
    `## Skills\n\n${skillSections}`,
    `## Journey\n\n${journeyItems}`,
    `## Contact\n\n- Email: ${profile.email}\n${linkList}`,
  ].join("\n\n");
}

function aboutMarkdown() {
  return [
    `# About ${profile.name}`,
    `> ${profile.bio[0]}`,
    profile.bio.slice(1).join("\n\n"),
    `## Education\n\n${profile.tagline} at ${profile.college} — data structures, DBMS, web tech & software engineering.`,
    `## Facts\n\n- Based in: ${profile.location}\n- Studying: ${profile.tagline}\n- Focus: Next.js · TypeScript\n- Status: Open to internships`,
    `## Currently\n\n${profile.currently.map((item) => `- ${item}`).join("\n")}`,
    `Links: [Home](${siteUrl}/) · [Contact](${siteUrl}/contact)`,
  ].join("\n\n");
}

function contactMarkdown() {
  return [
    `# Contact ${profile.name}`,
    `> ${profile.availability}.`,
    "Have an internship, a freelance idea, or just want to talk Next.js? My inbox is always open.",
    `## Email\n\n- ${profile.email}\n- Gmail: https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
    `## Elsewhere\n\n${linkList}`,
    `Links: [Home](${siteUrl}/) · [About](${siteUrl}/about)`,
  ].join("\n\n");
}

const markdownByPath = new Map<string, () => string>([
  ["/", homeMarkdown],
  ["/about", aboutMarkdown],
  ["/contact", contactMarkdown],
]);

export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept")?.toLowerCase() ?? "";
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const build = markdownByPath.get(pathname);

  if (build && accept.includes("text/markdown")) {
    return new NextResponse(`${build()}\n`, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
      },
    });
  }

  const response = NextResponse.next();
  if (build) {
    response.headers.set("Vary", "Accept");
  }
  return response;
}

export const config = {
  matcher: ["/", "/about", "/contact"],
};
