export type ContentSegment =
  | { type: "text"; content: string }
  | { type: "rawy"; id: number; name: string }
  | { type: "matn"; content: string };

export default function parseNarrationContent(html: string): ContentSegment[] {
  const segments: ContentSegment[] = [];
  const regex = /<a\s+class=(rawy|matn)(?:\s+id=(\d+))?>(.*?)<\/a>/g;
  let lastIndex = 0;

  for (const match of html.matchAll(regex)) {
    const [fullMatch, type, rawId, innerContent] = match;
    const matchIndex = match.index!;

    if (matchIndex > lastIndex) {
      segments.push({
        type: "text",
        content: html.slice(lastIndex, matchIndex),
      });
    }

    if (type === "rawy") {
      segments.push({
        type: "rawy",
        id: parseInt(rawId, 10),
        name: innerContent.trim(),
      });
    } else {
      segments.push({ type: "matn", content: innerContent.trim() });
    }

    lastIndex = matchIndex + fullMatch.length;
  }

  if (lastIndex < html.length) {
    segments.push({ type: "text", content: html.slice(lastIndex) });
  }

  return segments;
}
