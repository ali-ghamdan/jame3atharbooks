import { narrations, narrationType } from "./fake";

export default async function searchNarrations(
  query: string,
  narratorId?: string,
  bookId?: number,
) {
  const narrationsLength = narrations.length;
  const result: narrationType[] = [];

  for (let i = 0; i < narrationsLength; i++) {
    const narration = narrations[i];
    if (query && !narration.content.includes(query)) continue;
    if (narratorId && !narration.narratorsIds.includes(+narratorId)) continue;
    if (bookId && narration.bookId !== bookId) continue;

    result.push(narration);
  }

  return result;
}
