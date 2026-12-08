import { getProfile, getProjects, getPosts } from "@/lib/queries";
import { markdownResponse } from "@/lib/markdown-response";
import { SITE_URL } from "@/lib/site";

export async function GET() {
  const [profile, projects, posts] = await Promise.all([
    getProfile(), getProjects(), getPosts(),
  ]);

  return markdownResponse(
    [
      `# ${profile.name} — ${profile.role}`,
      profile.bio,
      [
        "## Work",
        ...projects.map((project) =>
          `- [${project.title}](${SITE_URL}/work/${project.slug}): ${project.blurb}`),
      ].join("\n"),
      [
        "## Writing",
        ...posts.map((post) =>
          `- [${post.title}](${SITE_URL}/writing/${post.slug}): ${post.excerpt}`),
      ].join("\n"),
      [
        "## Elsewhere",
        ...profile.socials.map(({ label, url }) => `- [${label}](${url})`),
        `- [About](${SITE_URL}/about)`,
        `- [Resume](${SITE_URL}/resume)`,
        `- [Contact](${SITE_URL}/contact)`,
        `- [Privacy](${SITE_URL}/privacy)`,
        `- [Agent instructions](${SITE_URL}/llms.txt)`,
      ].join("\n"),
    ].join("\n\n") + "\n",
  );
}
