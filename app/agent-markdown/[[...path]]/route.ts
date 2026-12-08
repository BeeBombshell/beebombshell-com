import { getPost, getProject } from "@/lib/queries";
import { markdownNotFound, markdownResponse } from "@/lib/markdown-response";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path } = await params;
  if (path?.length !== 2) return markdownNotFound();

  const [section, slug] = path;
  if (section === "writing") {
    const post = await getPost(slug);
    if (post?.status === "published") {
      return markdownResponse(`# ${post.title}\n\n${post.excerpt}\n\n${post.body}\n`);
    }
  }
  if (section === "work") {
    const project = await getProject(slug);
    if (project) {
      return markdownResponse(`# ${project.title}\n\n${project.blurb}\n\n${project.body}\n`);
    }
  }
  return markdownNotFound();
}
