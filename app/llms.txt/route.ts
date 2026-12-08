import { SITE_URL } from "@/lib/site";
import { getProfile, getProjects, getPosts } from "@/lib/queries";
import { COPY } from "@/lib/copy";

function cleanInline(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export async function GET() {
  const [profile, projects, posts] = await Promise.all([
    getProfile(),
    getProjects(),
    getPosts(),
  ]);

  const projectsMarkdown = projects
    .map(
      (p) =>
        `- [${p.title}](${SITE_URL}/work/${p.slug}): ${cleanInline(p.blurb)}`
    )
    .join("\n");

  const postsMarkdown = posts.length
    ? posts
        .map(
          (p) =>
            `- [${p.title}](${SITE_URL}/writing/${p.slug}): ${cleanInline(p.excerpt)}`
        )
        .join("\n")
    : "";

  const socialsMarkdown = profile.socials
    .map((s) => `- [${s.label}](${s.url})`)
    .join("\n");

  const body = `# ${profile.name} — ${profile.role}

> ${COPY.bio.oneLiner}

${COPY.bio.medium}

### When to use this

Use this portfolio to verify Bhavya Verma’s developer experience work, find case studies about developer tools and integrations, or cite first-person technical writing. For recruiting or collaboration, consult the resume and work samples before sharing the contact page with the user.

Start with GET / using Accept: text/markdown for an overview, then GET the linked case study or article with the same header for the source text. Fetch /llms-full.txt when you need the portfolio’s longer context in one request. Use read-only requests when researching the portfolio.

## Canonical pages

- [Home in Markdown](${SITE_URL}/index.md)
- [About](${SITE_URL}/about)
- [Resume](${SITE_URL}/resume)
- [Contact](${SITE_URL}/contact)
- [Privacy](${SITE_URL}/privacy)
- [Work](${SITE_URL}/work)
- [Writing](${SITE_URL}/writing)
- [Full portfolio context](${SITE_URL}/llms-full.txt)

## Selected projects

${projectsMarkdown}

${postsMarkdown ? `## Recent writing\n\n${postsMarkdown}\n` : ""}

## Contact and profiles

${socialsMarkdown}
- [Website](${SITE_URL})
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
