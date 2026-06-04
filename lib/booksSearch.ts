import listBooks from "./listBooks";

export default async function searchBooks(query: string, categoryId?: number) {
  return (await listBooks()).books.filter(
    (book) =>
      book.title.includes(query) && (!categoryId || book.category_id === categoryId),
  );
}
