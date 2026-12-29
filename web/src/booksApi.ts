export interface Book {
  id: string;
  title: string;
}

const booksUrl = '/api/books';

export async function fetchBooks(signal: AbortSignal): Promise<Book[]> {
  const response = await fetch(booksUrl, { signal });
  if (!response.ok) throw new Error(`GET books: ${response.status}`);
  return response.json();
}

export async function createBook(title: string): Promise<Book> {
  const response = await fetch(booksUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error(`POST books: ${response.status}`);
  return response.json();
}
