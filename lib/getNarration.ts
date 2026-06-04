import { narrations } from "./fake";
import getBook from "./getBook";

export default async function getNarration(
  bookId: number,
  narrationId: number,
) {
  const narration = narrations.find(
    (n) => n.bookId === bookId && n.id === narrationId,
  );
  if (!narration) return;
  const book = await getBook(bookId);
  if (!book) return;
  return { ...narration, book };
}
