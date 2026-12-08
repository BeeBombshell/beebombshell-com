export function preferredPageType(accept: string | null) {
  if (!accept?.trim()) return "html";

  const ranges = accept.toLowerCase().split(",").map((item) => {
    const [type, ...parameters] = item.trim().split(/\s*;\s*/);
    const quality = parameters.find((parameter) => parameter.startsWith("q="));
    const value = quality?.slice(2);
    return {
      type,
      q: value === undefined ? 1 : /^(?:0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/.test(value) ? Number(value) : 0,
    };
  });

  const quality = (type: string) =>
    [type, "text/*", "*/*"]
      .map((candidate) => ranges.find((range) => range.type === candidate))
      .find(Boolean)?.q ?? 0;

  const html = quality("text/html");
  const markdown = quality("text/markdown");
  const explicitMarkdown = ranges.some(({ type }) => type === "text/markdown");
  if (markdown > 0 && (markdown > html || (markdown === html && explicitMarkdown))) {
    return "markdown";
  }
  return html > 0 ? "html" : null;
}
