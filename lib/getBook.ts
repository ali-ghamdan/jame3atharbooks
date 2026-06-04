import listBooks from "./listBooks";

export default async function getBook(bookId: number) {
  const { books } = await listBooks();
  return books.find((book) => book.id === bookId);
}
